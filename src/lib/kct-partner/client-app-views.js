// DAV Partner System Frontend Views Part 2 (Ordering, Inquiries, Docs, Account, Admin Views & Actions)
export function renderKctPartnerClientViewsJs() {
  return `
  // A.2 Product Search & New Order
  function renderOrderNew() {
    const pd = state.productsData;
    if (!pd) return "<div class='kp-card'>제품 목록 로딩 중...</div>";
    const f = state.productFilter;
    const sc = pd.stockCounts || { ALL: 0, WAREHOUSE: 0, FACTORY: 0, MADE_TO_ORDER: 0 };

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">➕ 신규주문 — 제품 검색 (대리점 계약단가 자동 적용)</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">제품명을 클릭하면 규격별 상세 재고 현황이 표시되며, 주문 제출 시 서버에서 대리점 계약단가를 강제 계산합니다.</p>
        </div>
        <div style="display:flex;gap:0.4rem;">
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('cart')">📂 임시보관함 / 장바구니 보기 (\${state.me?.cartCount || 0})</button>
        </div>
      </div>

      <!-- Stock Type Tabs -->
      <div style="display:flex;gap:0.5rem;margin-bottom:0.85rem;flex-wrap:wrap;">
        <button class="kp-btn \${f.stockType==='ALL'?'':'kp-btn-outline'}" onclick="kpSetProductStockType('ALL')">전체 (\${sc.ALL})</button>
        <button class="kp-btn \${f.stockType==='WAREHOUSE'?'':'kp-btn-outline'}" onclick="kpSetProductStockType('WAREHOUSE')">🏪 창고상비 (\${sc.WAREHOUSE})</button>
        <button class="kp-btn \${f.stockType==='FACTORY'?'':'kp-btn-outline'}" onclick="kpSetProductStockType('FACTORY')">🏭 공장상비 (\${sc.FACTORY})</button>
        <button class="kp-btn \${f.stockType==='MADE_TO_ORDER'?'':'kp-btn-outline'}" onclick="kpSetProductStockType('MADE_TO_ORDER')">⚙️ 비상비/주문생산 (\${sc.MADE_TO_ORDER})</button>
      </div>

      <!-- Filter & Sort Bar -->
      <div class="kp-filter-bar">
        <select class="kp-select" onchange="state.productFilter.categoryId=this.value;kpGoTab('order-new')">
          <option value="">전체 제품군</option>
          \${(pd.categories || []).map(c => \`<option value="\${esc(c.id)}" \${f.categoryId===c.id?'selected':''}>\${esc(c.name)}</option>\`).join("")}
        </select>
        <select class="kp-select" onchange="state.productFilter.spec=this.value;kpGoTab('order-new')">
          <option value="">규격/포장 전체</option>
          <option value="300ml" \${f.spec==='300ml'?'selected':''}>300ml 카트리지</option>
          <option value="500ml" \${f.spec==='500ml'?'selected':''}>500ml 소시지</option>
          <option value="270ml" \${f.spec==='270ml'?'selected':''}>270ml 카트리지</option>
        </select>
        <select class="kp-select" onchange="state.productFilter.sort=this.value;kpGoTab('order-new')">
          <option value="accuracy" \${f.sort==='accuracy'?'selected':''}>정확도/관심순</option>
          <option value="sales" \${f.sort==='sales'?'selected':''}>판매량순</option>
          <option value="popularity" \${f.sort==='popularity'?'selected':''}>인기순</option>
        </select>
        <input class="kp-input" placeholder="결과 내 검색 (코드/색상)" value="\${esc(f.inResultQ)}" oninput="state.productFilter.inResultQ=this.value" onkeydown="if(event.key==='Enter')kpGoTab('order-new')" />
        <button class="kp-btn kp-btn-sm" onclick="kpGoTab('order-new')">조회</button>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpResetProductFilter()">초기화</button>
      </div>

      <div class="kp-card">
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th>선택</th>
                <th>관심</th>
                <th>상비구분</th>
                <th>제품코드 / 브랜드</th>
                <th>제품명 / 규격선택</th>
                <th>현재재고</th>
                <th class="num">표준단가</th>
                <th class="num">대리점 계약단가</th>
                <th>발주수량(BOX)</th>
                <th>바로담기</th>
              </tr>
            </thead>
            <tbody>
              \${(pd.products || []).map(p => {
                const firstSpecId = p.specs?.[0]?.id || "";
                const sel = state.selectedProducts[p.id] || { checked: false, qty: 10, specId: firstSpecId };
                const lowStock = p.stock_type !== "MADE_TO_ORDER" && Number(p.stock_qty) < Number(p.safety_stock_qty);
                return \`
                  <tr>
                    <td><input type="checkbox" \${sel.checked ? "checked" : ""} onchange="kpToggleSelectProduct('\${esc(p.id)}', this.checked, '\${esc(firstSpecId)}')" /></td>
                    <td>
                      <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpToggleFav('\${esc(p.id)}')" title="관심제품 등록/해제">
                        \${p.is_favorite ? "★" : "☆"}
                      </button>
                    </td>
                    <td><span class="kp-status st-\${p.stock_type==='WAREHOUSE'?'SHIPPING':p.stock_type==='FACTORY'?'PREPARING':'PENDING'}">\${esc(STOCK_LABELS[p.stock_type] || p.stock_type)}</span></td>
                    <td><strong>\${esc(p.code)}</strong><br/><small style="color:var(--text-muted)">\${esc(p.brand)}</small></td>
                    <td>
                      <div style="font-weight:800;">\${esc(p.name)}</div>
                      <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.25rem;">\${esc(p.description || p.spec_summary)}</div>
                      \${(p.specs && p.specs.length) ? \`
                        <select class="kp-select" style="font-size:0.8rem;padding:0.2rem 0.4rem;" onchange="kpSetProductSpec('\${esc(p.id)}', this.value)">
                          \${p.specs.map(s => \`<option value="\${esc(s.id)}" \${sel.specId===s.id?'selected':''}>\${esc(s.spec_name)} - \${esc(s.color_name)} (재고:\${s.stock_qty})</option>\`).join("")}
                        </select>
                      \` : ""}
                    </td>
                    <td>
                      <strong>\${fmt(p.stock_qty)} \${esc(p.unit)}</strong>
                      \${lowStock ? \`<br/><span style="color:var(--danger);font-size:0.74rem;font-weight:800;">⚠️ 안전재고 부족</span>\` : ""}
                    </td>
                    <td class="num" style="text-decoration:line-through;color:var(--text-muted)">\${fmt(p.standard_price)}원</td>
                    <td class="num">
                      <strong style="color:var(--brand);font-size:0.98rem;">\${fmt(p.unit_price)}원</strong>
                      \${p.discount_rate > 0 ? \`<br/><span style="color:var(--accent);font-size:0.75rem;font-weight:800;">-\${p.discount_rate}% 계약특가</span>\` : ""}
                    </td>
                    <td>
                      <input type="number" min="1" class="kp-input" style="width:78px;text-align:right;" value="\${sel.qty || 10}" onchange="kpSetProductQty('\${esc(p.id)}', this.value, '\${esc(firstSpecId)}')" />
                    </td>
                    <td>
                      <button class="kp-btn kp-btn-sm" onclick="kpQuickAddRow('\${esc(p.id)}', '\${esc(firstSpecId)}')">담기</button>
                    </td>
                  </tr>
                \`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Floating Action Bar -->
      <div class="kp-floating-bar">
        <div>
          <strong>선택 품목 발주 바</strong> &nbsp;|&nbsp; 장바구니 담기 후 수량 변경 시 자동 저장됩니다.
        </div>
        <div style="display:flex;gap:0.6rem;">
          <button class="kp-btn kp-btn-outline" style="color:#000;background:#fff;" onclick="kpGoTab('cart')">🛒 장바구니 보기 (\${state.me?.cartCount || 0})</button>
          <button class="kp-btn" onclick="kpAddSelectedProductsToCart(false)">+ 선택 상품 장바구니 담기</button>
          <button class="kp-btn kp-btn-accent" onclick="kpAddSelectedProductsToCart(true)">⚡ 선택 상품 즉시 구매하기</button>
        </div>
      </div>
    \`;
  }

  // A.3 Cart, Saved Bundles & Order Checkout
  function renderCartAndCheckout() {
    const c = state.cartData;
    if (!c) return "<div class='kp-card'>장바구니 로딩 중...</div>";
    const items = c.items || [];
    const sum = c.summary || { itemCount: 0, totalQty: 0, supplyAmount: 0, vatAmount: 0, totalAmount: 0 };
    const defaultAddr = (c.addresses || [])[0] || {};

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🛒 장바구니 & 주문서 작성 (\${esc(c.agency?.name || "")})</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">수량 변경 시 자동 저장되며, 단가는 서버의 대리점 계약단가가 강제 적용됩니다.</p>
        </div>
        <div style="display:flex;gap:0.45rem;">
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpSaveCartBundle()">📥 현재 장바구니 임시저장(보관함)</button>
          <button class="kp-btn kp-btn-danger kp-btn-sm" onclick="kpClearCart()">전체 비우기</button>
        </div>
      </div>

      <div class="kp-grid-2">
        <div>
          <div class="kp-card">
            <div class="kp-card-title">
              <span>담긴 품목 (\${items.length}종 / 총 \${fmt(sum.totalQty)} BOX)</span>
              <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('order-new')">+ 품목 추가검색</button>
            </div>
            \${items.length === 0 ? \`<div style="padding:2rem;text-align:center;color:var(--text-muted);">장바구니에 담긴 품목이 없습니다.</div>\` : \`
              <table class="kp-table">
                <thead>
                  <tr>
                    <th>품목코드/규격</th>
                    <th class="num">계약단가(서버확정)</th>
                    <th>수량(자동저장)</th>
                    <th class="num">공급가액</th>
                    <th class="num">합계(VAT포함)</th>
                    <th>삭제</th>
                  </tr>
                </thead>
                <tbody>
                  \${items.map(it => \`
                    <tr>
                      <td>
                        <strong>\${esc(it.product_code)}</strong> — \${esc(it.product_name)}<br/>
                        <small style="color:var(--text-muted)">\${esc(it.spec_name || it.spec_summary)} \${it.color_name ? ' / ' + esc(it.color_name) : ''}</small>
                      </td>
                      <td class="num"><strong>\${fmt(it.unit_price)}원</strong></td>
                      <td>
                        <input type="number" min="1" class="kp-input" style="width:76px;text-align:right;" value="\${it.quantity}" onchange="kpUpdateCartQty('\${esc(it.id)}', this.value)" />
                      </td>
                      <td class="num">\${fmt(it.supply_amount)}원</td>
                      <td class="num"><strong>\${fmt(it.total_amount)}원</strong></td>
                      <td><button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpRemoveCartItem('\${esc(it.id)}')">삭제</button></td>
                    </tr>
                  \`).join("")}
                </tbody>
              </table>
            \`}
            <div style="margin-top:1rem;padding:0.9rem;background:var(--surface-alt);border-radius:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;">
              <div>공급가액 합계: <strong>\${fmt(sum.supplyAmount)}원</strong> + 부가세(10%): <strong>\${fmt(sum.vatAmount)}원</strong></div>
              <div style="font-size:1.2rem;font-weight:900;color:var(--brand);">총 결제예정 합계: \${fmt(sum.totalAmount)} 원</div>
            </div>
          </div>

          <!-- Saved Bundles (임시보관함) -->
          <div class="kp-card">
            <div class="kp-card-title"><span>📂 임시보관함 (보관함 불러오기)</span></div>
            \${(c.savedBundles || []).length === 0 ? \`<div style="font-size:0.85rem;color:var(--text-muted);">저장된 보관함이 없습니다.</div>\` : \`
              <table class="kp-table">
                <thead><tr><th>보관함 명칭</th><th>품목수</th><th class="num">예상합계</th><th>작업</th></tr></thead>
                <tbody>
                  \${(c.savedBundles || []).map(b => \`
                    <tr>
                      <td><strong>\${esc(b.bundleName)}</strong></td>
                      <td>\${b.itemCount}종</td>
                      <td class="num">\${fmt(b.totalAmount)}원</td>
                      <td>
                        <button class="kp-btn kp-btn-sm" onclick="kpLoadBundle('\${esc(b.bundleName)}')">장바구니로 불러오기</button>
                        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpDeleteBundle('\${esc(b.bundleName)}')">삭제</button>
                      </td>
                    </tr>
                  \`).join("")}
                </tbody>
              </table>
            \`}
          </div>
        </div>

        <!-- Order Form -->
        <div class="kp-card">
          <div class="kp-card-title"><span>📝 주문서 작성 및 배송지 지정</span></div>
          <div style="margin-bottom:0.85rem;">
            <label style="font-weight:700;display:block;margin-bottom:0.3rem;">저장된 배송지 선택</label>
            <select class="kp-select" style="width:100%;" onchange="kpSelectSavedAddress(this.value)">
              \${(c.addresses || []).map((a, idx) => \`
                <option value="\${idx}">\${esc(a.alias)} — \${esc(a.address1)} (\${esc(a.recipient_name)})</option>
              \`).join("")}
              <option value="new">+ 신규 배송지 직접 입력</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-bottom:0.75rem;">
            <div>
              <label style="font-weight:700;display:block;margin-bottom:0.25rem;">납품 요청일 *</label>
              <input id="kp-ord-date" type="date" class="kp-input" style="width:100%;" value="2026-10-30" />
            </div>
            <div>
              <label style="font-weight:700;display:block;margin-bottom:0.25rem;">주문 구분</label>
              <select id="kp-ord-type" class="kp-select" style="width:100%;">
                <option value="일반주문">일반주문 (창고/공장출고)</option>
                <option value="현장직송">현장직송 (화물/독차)</option>
                <option value="특수조색">특수조색 발주</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-bottom:0.75rem;">
            <div>
              <label style="font-weight:700;display:block;margin-bottom:0.25rem;">수령인 성명 *</label>
              <input id="kp-ord-rec" class="kp-input" style="width:100%;" value="\${esc(defaultAddr.recipient_name || "")}" />
            </div>
            <div>
              <label style="font-weight:700;display:block;margin-bottom:0.25rem;">수령인 연락처 *</label>
              <input id="kp-ord-phone" class="kp-input" style="width:100%;" value="\${esc(defaultAddr.phone || "")}" />
            </div>
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;margin-bottom:0.25rem;">배송 기본주소 *</label>
            <input id="kp-ord-addr1" class="kp-input" style="width:100%;" value="\${esc(defaultAddr.address1 || "")}" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;margin-bottom:0.25rem;">상세 주소</label>
            <input id="kp-ord-addr2" class="kp-input" style="width:100%;" value="\${esc(defaultAddr.address2 || "")}" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;margin-bottom:0.25rem;">배송 메모 (하차방식/입고시간)</label>
            <input id="kp-ord-memo" class="kp-input" style="width:100%;" value="\${esc(defaultAddr.default_memo || "")}" />
          </div>
          <div style="margin-bottom:1.1rem;">
            <label style="font-weight:700;display:block;margin-bottom:0.25rem;">첨부파일 (현장약도/발주서 선택)</label>
            <input id="kp-ord-file" type="file" class="kp-input" style="width:100%;" />
          </div>
          <button class="kp-btn kp-btn-accent" style="width:100%;padding:0.8rem;font-size:1rem;" onclick="kpOpenOrderConfirmModal()">
            ✅ 주문서 최종 확인 및 발주 제출 (\${fmt(sum.totalAmount)}원)
          </button>
        </div>
      </div>
    \`;
  }

  // A.4 Order Processing Status (주문처리 현황 - 주문서/제품 단위, 간단히/자세히, 취소/취소요청, 재주문)
  function renderOrdersList(isAdminView = false) {
    const od = state.ordersData;
    if (!od) return "<div class='kp-card'>주문 목록 로딩 중...</div>";
    const of = state.orderFilter;

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">\${isAdminView ? "⚙️ 본사 전사 주문/출고 통합 관리" : "📦 주문처리 현황"}</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">
            접수대기 상태에서만 즉시 취소가 가능하며, 준비중 이후 단계는 취소 요청으로 처리됩니다.
          </p>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <button class="kp-btn \${of.viewMode==='order'?'':'kp-btn-outline'} kp-btn-sm" onclick="state.orderFilter.viewMode='order';kpGoTab('\${state.activeTab}')">📋 주문서 단위 보기</button>
          <button class="kp-btn \${of.viewMode==='item'?'':'kp-btn-outline'} kp-btn-sm" onclick="state.orderFilter.viewMode='item';kpGoTab('\${state.activeTab}')">📦 제품 단위 보기</button>
          <button class="kp-btn \${of.detailMode==='simple'?'':'kp-btn-outline'} kp-btn-sm" onclick="state.orderFilter.detailMode=state.orderFilter.detailMode==='simple'?'detailed':'simple';render()">
            \${of.detailMode === "simple" ? "🔍 자세히 보기" : "📄 간단히 보기"}
          </button>
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpExportOrdersCsv()">📥 엑셀(CSV) 다운로드</button>
        </div>
      </div>

      <div class="kp-filter-bar">
        <button class="kp-btn \${of.status==='ALL'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('ALL')">전체</button>
        <button class="kp-btn \${of.status==='PENDING'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('PENDING')">접수대기</button>
        <button class="kp-btn \${of.status==='PREPARING'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('PREPARING')">제품준비</button>
        <button class="kp-btn \${of.status==='READY_TO_SHIP'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('READY_TO_SHIP')">배송준비</button>
        <button class="kp-btn \${of.status==='SHIPPING'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('SHIPPING')">배송중</button>
        <button class="kp-btn \${of.status==='DELIVERED'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('DELIVERED')">배송완료</button>
        <button class="kp-btn \${of.status==='CANCELLED'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpFilterOrderStatus('CANCELLED')">취소</button>
        <input type="date" class="kp-input" value="\${esc(of.from)}" onchange="state.orderFilter.from=this.value" />
        <span>~</span>
        <input type="date" class="kp-input" value="\${esc(of.to)}" onchange="state.orderFilter.to=this.value" />
        <input class="kp-input" placeholder="주문번호/제품명/납품지 검색" value="\${esc(of.q)}" oninput="state.orderFilter.q=this.value" onkeydown="if(event.key==='Enter')kpGoTab('\${state.activeTab}')" />
        <button class="kp-btn kp-btn-sm" onclick="kpGoTab('\${state.activeTab}')">조회</button>
      </div>

      <div class="kp-card">
        <div class="kp-card-title">
          <span>총 <strong>\${od.total || 0}</strong>건이 조회되었습니다.</span>
          \${isAdminView ? \`
            <div style="display:flex;gap:0.4rem;">
              <button class="kp-btn kp-btn-sm" onclick="kpBulkAdminStatus('PREPARING')">일괄 제품준비 전환</button>
              <button class="kp-btn kp-btn-sm" onclick="kpBulkAdminStatus('SHIPPING')">일괄 배송중 전환</button>
              <button class="kp-btn kp-btn-sm" onclick="kpBulkAdminStatus('DELIVERED')">일괄 배송완료 전환</button>
            </div>
          \` : ""}
        </div>

        \${od.viewMode === "item" ? \`
          <div class="kp-table-wrap">
            <table class="kp-table">
              <thead>
                <tr>
                  <th>주문번호</th>
                  <th>주문일 / 납기일</th>
                  <th>대리점</th>
                  <th>상태</th>
                  <th>제품코드</th>
                  <th>제품명 / 규격</th>
                  <th class="num">주문수량</th>
                  <th class="num">출고/미출고</th>
                  <th class="num">계약단가</th>
                  <th class="num">합계(VAT)</th>
                </tr>
              </thead>
              <tbody>
                \${(od.items || []).map(it => \`
                  <tr>
                    <td><strong>#\${esc(it.order_no)}</strong></td>
                    <td>\${esc((it.ordered_at||"").slice(5,10))} / \${esc((it.requested_delivery_date||"").slice(5,10))}</td>
                    <td>\${esc(it.agency_name)}</td>
                    <td><span class="kp-status st-\${esc(it.order_status)}">\${esc(STATUS_LABELS[it.order_status] || it.order_status)}</span></td>
                    <td><strong>\${esc(it.product_code)}</strong></td>
                    <td>\${esc(it.product_name)}<br/><small style="color:var(--text-muted)">\${esc(it.spec_name)}</small></td>
                    <td class="num">\${fmt(it.ordered_qty)} \${esc(it.unit)}</td>
                    <td class="num">\${fmt(it.shipped_qty)} / <span style="color:\${it.unshipped_qty>0?'var(--danger)':'inherit'}">\${fmt(it.unshipped_qty)}</span></td>
                    <td class="num">\${fmt(it.unit_price)}원</td>
                    <td class="num"><strong>\${fmt(it.total_amount)}원</strong></td>
                  </tr>
                \`).join("")}
              </tbody>
            </table>
          </div>
        \` : \`
          <div class="kp-table-wrap">
            <table class="kp-table">
              <thead>
                <tr>
                  \${isAdminView ? \`<th><input type="checkbox" onchange="kpToggleAllAdminOrders(this.checked)" /></th><th>대리점</th>\` : ""}
                  <th>주문번호</th>
                  <th>주문일</th>
                  <th>납품요청일</th>
                  <th>상태</th>
                  <th>주문품목</th>
                  \${of.detailMode === "detailed" ? \`<th>배송지 / 수령인</th>\` : ""}
                  <th class="num">공급가액</th>
                  <th class="num">총금액(VAT)</th>
                  <th>관리 / 액션</th>
                </tr>
              </thead>
              <tbody>
                \${(od.orders || []).map(o => \`
                  <tr>
                    \${isAdminView ? \`
                      <td><input type="checkbox" class="kp-adm-ord-chk" value="\${esc(o.id)}" /></td>
                      <td><strong>\${esc(o.agency_name)}</strong><br/><small>\${esc(o.branch_name)}</small></td>
                    \` : ""}
                    <td><strong>#\${esc(o.order_no)}</strong>\${o.credit_exceeded ? '<br/><span class="kp-status st-CANCEL_REQUESTED">여신초과</span>' : ''}</td>
                    <td>\${esc((o.ordered_at||"").slice(0,10))}</td>
                    <td>\${esc(o.requested_delivery_date)}</td>
                    <td><span class="kp-status st-\${esc(o.status)}">\${esc(STATUS_LABELS[o.status] || o.status)}</span></td>
                    <td><strong>\${esc(o.item_summary)}</strong></td>
                    \${of.detailMode === "detailed" ? \`
                      <td>\${esc(o.shipping_address1)} \${esc(o.shipping_address2 || "")}<br/><small style="color:var(--text-muted)">수령인: \${esc(o.recipient_name)} (\${esc(o.recipient_phone)})</small></td>
                    \` : ""}
                    <td class="num">\${fmt(o.supply_amount)}원</td>
                    <td class="num"><strong>\${fmt(o.total_amount)}원</strong></td>
                    <td>
                      <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
                        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpOpenOrderDetailModal('\${esc(o.id)}')">상세/이력</button>
                        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpReorder('\${esc(o.id)}')">재주문</button>
                        \${!["CANCELLED", "DELIVERED", "CANCEL_REQUESTED"].includes(o.status) ? \`
                          <button class="kp-btn kp-btn-danger kp-btn-sm" onclick="kpCancelOrder('\${esc(o.id)}', '\${esc(o.status)}')">
                            \${o.status === "PENDING" ? "즉시취소" : "취소요청"}
                          </button>
                        \` : ""}
                        \${isAdminView ? \`
                          <button class="kp-btn kp-btn-accent kp-btn-sm" onclick="kpOpenAdminShipmentModal('\${esc(o.id)}')">출고/부분출고 지시</button>
                        \` : ""}
                      </div>
                    </td>
                  </tr>
                \`).join("")}
              </tbody>
            </table>
          </div>
        \`}
      </div>
    \`;
  }

  // A.5 Confirmed Purchases (매입현황 - 출고 확정 기준)
  function renderPurchases() {
    const p = state.purchasesData;
    if (!p) return "<div class='kp-card'>매입 현황 로딩 중...</div>";
    const t = p.totals || { count: 0, totalQty: 0, supplyAmount: 0, vatAmount: 0, totalAmount: 0 };

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🧾 매입 현황 (출고 확정 기준)</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">본사 물류센터 출고 확정 기준으로 집계된 정식 매입 내역입니다.</p>
        </div>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpExportPurchasesCsv()">📥 엑셀(CSV) 다운로드</button>
      </div>

      <div class="kp-filter-bar">
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="state.from='2026-10-01';state.to='2026-10-31';kpGoTab('purchases')">당월(10월)</button>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="state.from='2026-09-01';state.to='2026-09-30';kpGoTab('purchases')">전월(9월)</button>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="state.from='2026-10-25';state.to='2026-10-25';kpGoTab('purchases')">오늘</button>
        <input type="date" class="kp-input" value="\${esc(state.from)}" onchange="state.from=this.value" />
        <span>~</span>
        <input type="date" class="kp-input" value="\${esc(state.to)}" onchange="state.to=this.value" />
        <button class="kp-btn kp-btn-sm" onclick="kpGoTab('purchases')">조회</button>
      </div>

      <div class="kp-card" style="background:var(--brand-light);border-color:var(--brand);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>총 출고확정 건수: <strong>\${fmt(t.count)}건</strong> &nbsp;|&nbsp; 총 수량: <strong>\${fmt(t.totalQty)} BOX</strong> &nbsp;|&nbsp; 공급가액: <strong>\${fmt(t.supplyAmount)}원</strong></div>
          <div style="font-size:1.3rem;font-weight:900;color:var(--brand);">총 매입 금액: \${fmt(t.totalAmount)} 원 (VAT 포함)</div>
        </div>
      </div>

      <div class="kp-card">
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th>출고일자</th>
                <th>주문구분</th>
                <th>영업소</th>
                <th>제품코드</th>
                <th>제품명 / 규격</th>
                <th>단위</th>
                <th class="num">수량</th>
                <th class="num">계약단가</th>
                <th class="num">공급가액</th>
                <th class="num">총금액(VAT)</th>
                <th>배송주소 / 메모</th>
                <th>LOT번호</th>
              </tr>
            </thead>
            <tbody>
              \${(p.rows || []).map(r => \`
                <tr>
                  <td><strong>\${esc(r.shipped_date)}</strong></td>
                  <td>\${esc(r.order_type)}</td>
                  <td>\${esc(r.branch_name)}</td>
                  <td><strong>\${esc(r.product_code)}</strong></td>
                  <td>\${esc(r.product_name)}<br/><small style="color:var(--text-muted)">\${esc(r.spec_name)}</small></td>
                  <td>\${esc(r.unit)}</td>
                  <td class="num"><strong>\${fmt(r.shipped_qty)}</strong></td>
                  <td class="num">\${fmt(r.unit_price)}원</td>
                  <td class="num">\${fmt(r.supply_amount)}원</td>
                  <td class="num"><strong>\${fmt(r.total_amount)}원</strong></td>
                  <td>\${esc(r.shipping_address1)} \${esc(r.shipping_address2 || "")}<br/><small style="color:var(--text-muted)">\${esc(r.delivery_memo || "")}</small></td>
                  <td><span class="kp-quick-tag" onclick="kpGoTab('docs')">\${esc(r.lot_no || "-")}</span></td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    \`;
  }

  // A.6 Shipments & Unshipped Orders (출고현황 & 미생산/미출고 주문현황)
  function renderShipmentsAndUnshipped() {
    const s = state.shipmentsData;
    if (!s) return "<div class='kp-card'>출고 현황 로딩 중...</div>";

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🚚 출고 현황 & 미생산/미출고 주문현황</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">부분 출고 시 미출고 잔량과 본사 입력 사유, 예상 출고일을 실시간으로 확인할 수 있습니다.</p>
        </div>
      </div>

      <div class="kp-card">
        <div class="kp-card-title"><span>⚠️ 미생산 / 미출고 주문현황 (\${(s.unshippedItems || []).length}건)</span></div>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th>주문번호</th>
                <th>납품요청일</th>
                <th>제품코드 / 제품명</th>
                <th class="num">주문수량</th>
                <th class="num">기출고수량</th>
                <th class="num">미출고잔량</th>
                <th>미출고/미생산 사유 (본사입력)</th>
                <th>예상출고일</th>
              </tr>
            </thead>
            <tbody>
              \${(s.unshippedItems || []).map(u => \`
                <tr>
                  <td><strong>#\${esc(u.order_no)}</strong></td>
                  <td>\${esc(u.requested_delivery_date)}</td>
                  <td><strong>\${esc(u.product_code)}</strong> — \${esc(u.product_name)}</td>
                  <td class="num">\${fmt(u.ordered_qty)}</td>
                  <td class="num">\${fmt(u.shipped_qty)}</td>
                  <td class="num"><strong style="color:var(--danger)">\${fmt(u.unshipped_qty)} \${esc(u.unit)}</strong></td>
                  <td><span style="color:var(--warn);font-weight:700;">\${esc(u.unshipped_reason || "출고 대기")}</span></td>
                  <td><strong>\${esc(u.expected_ship_date || "-")}</strong></td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kp-card">
        <div class="kp-card-title"><span>✅ 출고 완료 및 운송장 내역 (\${(s.shipments || []).length}건)</span></div>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th>출고번호</th>
                <th>출고일</th>
                <th>구분</th>
                <th>제품코드</th>
                <th class="num">출고수량</th>
                <th class="num">출고합계(VAT)</th>
                <th>운송사 / 운송장번호</th>
                <th>LOT번호</th>
              </tr>
            </thead>
            <tbody>
              \${(s.shipments || []).map(sh => \`
                <tr>
                  <td><strong>\${esc(sh.shipment_no)}</strong></td>
                  <td>\${esc(sh.shipped_date)}</td>
                  <td><span class="kp-status st-\${sh.order_type==='부분출고'?'PREPARING':'SHIPPING'}">\${esc(sh.order_type)}</span></td>
                  <td><strong>\${esc(sh.product_code)}</strong> (\${esc(sh.spec_name)})</td>
                  <td class="num"><strong>\${fmt(sh.shipped_qty)} \${esc(sh.unit)}</strong></td>
                  <td class="num">\${fmt(sh.total_amount)}원</td>
                  <td><strong>\${esc(sh.carrier_name || "-")}</strong> / \${esc(sh.tracking_no || "-")}</td>
                  <td>\${esc(sh.lot_no || "-")}</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    \`;
  }

  // A.7 Payments & Card Trade Info (카드거래내역 및 입금현황)
  function renderPayments() {
    const p = state.paymentsData;
    if (!p) return "<div class='kp-card'>결제 내역 로딩 중...</div>";
    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">💳 카드거래내역 및 입금 현황</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">현금, 전자어음, 법인카드 결제 및 만기일 내역을 조회합니다.</p>
        </div>
      </div>
      <div class="kp-card">
        <table class="kp-table">
          <thead>
            <tr>
              <th>입금/결제일자</th>
              <th>대리점</th>
              <th>결제구분</th>
              <th class="num">입금/결제금액</th>
              <th>은행/카드사/발행인</th>
              <th>어음번호 / 카드승인번호</th>
              <th>어음 만기일</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            \${(p.payments || []).map(py => \`
              <tr>
                <td><strong>\${esc(py.payment_date)}</strong></td>
                <td>\${esc(py.agency_name)}</td>
                <td><span class="kp-status st-PREPARING">\${esc(py.payment_type)}</span></td>
                <td class="num"><strong>\${fmt(py.amount)}원</strong></td>
                <td>\${esc(py.bank_or_issuer || "-")}</td>
                <td>\${esc(py.note_no || py.card_approval_no || "-")}</td>
                <td>\${esc(py.maturity_date || "-")}</td>
                <td>\${esc(py.memo || "")}</td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  // A.8 Receivables & Aging Statement (채권채무조회서)
  function renderReceivables() {
    const r = state.receivablesData;
    if (!r) return "<div class='kp-card'>채권채무조회서 로딩 중...</div>";

    if (r.isAllAgencies) {
      return renderAdminReceivables(r);
    }

    const rcv = r.receivable || {};
    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">📈 채권채무조회서 (\${esc(r.agency?.name || "")})</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">발행년월: \${esc(r.yearMonth)} | 회계단위: 영업본부(A60) | 사업부: 실란트(B2)</p>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;" class="no-print">
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="window.print()">🖨️ 레포트 / 확인서 PDF 인쇄</button>
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpExportReceivablesCsv()">📥 엑셀 다운로드</button>
          <button class="kp-btn kp-btn-sm" onclick="kpOpenQuarterConfirmModal('거래처조회용')">📄 분기별 채권채무확인서 (거래처조회용)</button>
          <button class="kp-btn kp-btn-accent kp-btn-sm" onclick="kpOpenQuarterConfirmModal('DAV DAvHAvE 발행용')">🔏 DAV 발행용 확인서 출력</button>
        </div>
      </div>

      <!-- Monthly Payment & Balance Table (Exact Reference Match) -->
      <div class="kp-card">
        <div class="kp-card-title"><span>1. 당월 입금 및 채무 잔액 명세 (단위: 원)</span></div>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th rowspan="2">월</th>
                <th colspan="3" style="text-align:center;">입금 내역</th>
                <th colspan="4" style="text-align:center;">당월 채무 잔액</th>
                <th rowspan="2" class="num">선급금</th>
              </tr>
              <tr>
                <th class="num">현금</th>
                <th class="num">어음</th>
                <th class="num">기타/카드</th>
                <th class="num">외상매입금</th>
                <th class="num">어음</th>
                <th class="num">미지급금</th>
                <th class="num">미지급채권</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>\${esc((r.yearMonth||"2026-10").slice(5,7))}월</strong></td>
                <td class="num">\${fmt(rcv.cash_paid)}</td>
                <td class="num">\${fmt(rcv.note_paid)}</td>
                <td class="num">\${fmt(rcv.other_paid)}</td>
                <td class="num"><strong style="font-size:1.05rem;color:var(--brand);">\${fmt(rcv.accounts_payable)}</strong></td>
                <td class="num">\${fmt(rcv.notes_payable)}</td>
                <td class="num">\${fmt(rcv.accrued_payable)}</td>
                <td class="num">\${fmt(rcv.unpaid_receivable)}</td>
                <td class="num">\${fmt(rcv.advance_payment)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 7-Bucket Aging Table + Visual Bar -->
      <div class="kp-card">
        <div class="kp-card-title"><span>2. 채권 연령 분석 (7구간 상세)</span></div>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th class="num">1~30일</th>
                <th class="num">31~60일</th>
                <th class="num">61~90일</th>
                <th class="num">91~120일</th>
                <th class="num">121~150일</th>
                <th class="num">151~180일</th>
                <th class="num" style="color:var(--danger)">180일 초과</th>
                <th class="num">합계 잔액</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="num"><strong>\${fmt(rcv.age_1_30)}</strong></td>
                <td class="num"><strong>\${fmt(rcv.age_31_60)}</strong></td>
                <td class="num">\${fmt(rcv.age_61_90)}</td>
                <td class="num">\${fmt(rcv.age_91_120)}</td>
                <td class="num">\${fmt(rcv.age_121_150)}</td>
                <td class="num">\${fmt(rcv.age_151_180)}</td>
                <td class="num" style="color:var(--danger);font-weight:800;">\${fmt(rcv.age_over_180)}</td>
                <td class="num"><strong style="color:var(--brand);font-size:1.05rem;">\${fmt(r.totalPayable)}원</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.6rem;">
          ※ 본 연령은 거래선 합계단위이므로, 영업소/사업부별 연령과 차이가 발생할 수 있습니다. 차이 발생 시 담당 영업사원(\${esc(r.agency?.sales_rep_name || "박영업 과장")})에게 문의하시기 바랍니다.
        </p>
      </div>

      <!-- Electronic Notes Detail -->
      <div class="kp-card">
        <div class="kp-card-title"><span>3. 어음 입금 및 만기 상세 내역</span></div>
        <table class="kp-table">
          <thead>
            <tr><th>어음번호</th><th>구분</th><th class="num">금액</th><th>입금일자</th><th>만료일자</th><th>지급지/발행인</th></tr>
          </thead>
          <tbody>
            \${(r.notesList || []).length === 0 ? \`<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">조회된 데이터가 없습니다</td></tr>\` : (r.notesList || []).map(n => \`
              <tr>
                <td><strong>\${esc(n.note_no)}</strong></td>
                <td>전자어음</td>
                <td class="num"><strong>\${fmt(n.amount)}원</strong></td>
                <td>\${esc(n.payment_date)}</td>
                <td><strong>\${esc(n.maturity_date)}</strong></td>
                <td>\${esc(n.bank_or_issuer)} (\${esc(n.payable_place || "")})</td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  // A.9 Issuance Center (거래명세서/거래장, 기술자료 TDS/MSDS, 로트번호 시험성적서)
  function renderDocsCenter() {
    const fd = state.filesData || { files: [] };
    const pd = state.purchasesData || { rows: [], totals: {} };

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🖨️ 발급 센터 — 거래명세서(거래장) · 기술자료 · 로트별 시험성적서</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">모든 문서는 즉시 A4 인쇄/PDF 저장 및 엑셀 다운로드가 가능합니다.</p>
        </div>
        <button class="kp-btn kp-btn-sm no-print" onclick="window.print()">🖨️ 현재 화면 A4 인쇄 / PDF 저장</button>
      </div>

      <!-- Lot Number Test Report Lookup -->
      <div class="kp-card">
        <div class="kp-card-title">
          <span>🔬 시험성적서(COA) & 기술자료(TDS/MSDS) 조회 및 발급</span>
          <div style="display:flex;gap:0.4rem;">
            <input id="kp-lot-q" class="kp-input" placeholder="LOT번호 또는 제품코드 입력 (예: LOT-202610-DAV791)" onkeydown="if(event.key==='Enter')kpSearchLotFiles()" />
            <button class="kp-btn kp-btn-sm" onclick="kpSearchLotFiles()">조회</button>
          </div>
        </div>
        <table class="kp-table">
          <thead>
            <tr><th>문서구분</th><th>제품코드</th><th>LOT 번호</th><th>시험/개정일</th><th>판정결과 / 물성요약</th><th>발급/출력</th></tr>
          </thead>
          <tbody>
            \${(fd.files || []).map(f => \`
              <tr>
                <td><span class="kp-status st-\${f.doc_type==='TEST_REPORT'?'SHIPPING':'PREPARING'}">\${esc(f.doc_type)}</span></td>
                <td><strong>\${esc(f.product_code || "-")}</strong></td>
                <td><strong>\${esc(f.lot_no || "공통규격")}</strong></td>
                <td>\${esc(f.test_date || "-")}</td>
                <td>
                  <strong>\${esc(f.test_result)}</strong><br/>
                  <small style="color:var(--text-muted)">\${esc(f.spec_summary)}</small>
                </td>
                <td>
                  <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpOpenCertPrintModal('\${esc(f.id)}')">🖨️ 성적서/문서 출력</button>
                </td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>

      <!-- Transaction Statement (거래명세서 / 거래장) -->
      <div class="kp-card">
        <div class="kp-card-title">
          <span>📄 월간 거래명세서 (거래장 출력) — 2026년 10월</span>
          <button class="kp-btn kp-btn-outline kp-btn-sm no-print" onclick="kpExportPurchasesCsv()">📥 거래장 엑셀 다운로드</button>
        </div>
        <div style="border:2px solid var(--text);padding:1.25rem;border-radius:8px;">
          <div style="display:flex;justify-content:space-between;border-bottom:2px solid var(--text);padding-bottom:0.85rem;margin-bottom:0.85rem;flex-wrap:wrap;">
            <div>
              <h2 style="font-size:1.35rem;font-weight:900;">거 래 명 세 표 (원장)</h2>
              <div style="font-size:0.84rem;">수신(대리점): <strong>\${esc(state.me?.agency?.name || "데브란트")} 귀하</strong> (\${esc(state.me?.agency?.biz_no || "214-86-39201")})</div>
            </div>
            <div style="text-align:right;font-size:0.84rem;">
              <div>공급자: <strong>DAV DAvHAvE</strong> (대표: DavE)</div>
              <div>발행일: 2026-10-25 &nbsp;|&nbsp; 직인생략 (전자발행 진본)</div>
            </div>
          </div>
          <table class="kp-table">
            <thead>
              <tr><th>출고일</th><th>출고번호</th><th>품목코드 / 품명</th><th>규격</th><th class="num">수량</th><th class="num">단가</th><th class="num">공급가액</th><th class="num">세액</th></tr>
            </thead>
            <tbody>
              \${(pd.rows || []).map(r => \`
                <tr>
                  <td>\${esc(r.shipped_date)}</td>
                  <td>\${esc(r.shipment_no)}</td>
                  <td><strong>\${esc(r.product_code)}</strong> (\${esc(r.product_name)})</td>
                  <td>\${esc(r.spec_name)}</td>
                  <td class="num">\${fmt(r.shipped_qty)}</td>
                  <td class="num">\${fmt(r.unit_price)}</td>
                  <td class="num">\${fmt(r.supply_amount)}</td>
                  <td class="num">\${fmt(r.vat_amount)}</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
          <div style="margin-top:0.85rem;text-align:right;font-size:1.05rem;font-weight:900;">
            공급가액 합계: \${fmt(pd.totals?.supplyAmount)}원 &nbsp;|&nbsp; 부가세: \${fmt(pd.totals?.vatAmount)}원 &nbsp;|&nbsp; 합계금액: \${fmt(pd.totals?.totalAmount)}원
          </div>
        </div>
      </div>
    \`;
  }

  // A.10 Account Info (15-min Password Re-verification Gate) & Addresses
  function renderAccountSettings() {
    const me = state.me;
    if (!me) return "";
    if (!me.user.reauthValid && !me.isAdmin) {
      return \`
        <div class="kp-card" style="max-width:520px;margin:2rem auto;text-align:center;padding:2rem;">
          <h2 style="font-size:1.25rem;font-weight:800;margin-bottom:0.5rem;">🔐 계정정보 보호를 위한 비밀번호 재확인</h2>
          <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:1.25rem;">
            안전한 대리점 정보 및 배송지 관리를 위해 비밀번호를 다시 한 번 입력해 주세요. (인증 후 15분간 유효)
          </p>
          <form onsubmit="kpSubmitReauth(event)" style="display:flex;gap:0.5rem;justify-content:center;">
            <input id="kp-reauth-pw" type="password" class="kp-input" placeholder="현재 비밀번호 입력 (데모: 1111)" value="1111" required />
            <button type="submit" class="kp-btn">확인 (15분 인증)</button>
          </form>
        </div>
      \`;
    }

    const addrs = state.cartData?.addresses || [];
    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🔐 정보관리 — 계정정보 · 배송지 주소록 · 알림 설정</h1>
          <p style="font-size:0.85rem;color:var(--success);font-weight:700;">✓ 비밀번호 재확인 인증 완료 (15분간 유효)</p>
        </div>
      </div>

      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title"><span>👤 담당자 계정 및 비밀번호 변경</span></div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;">로그인 아이디</label>
            <input class="kp-input" style="width:100%;background:var(--surface-alt);" value="\${esc(me.user.loginId)}" disabled />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;">담당자명 / 직책</label>
            <input id="kp-acc-name" class="kp-input" style="width:100%;" value="\${esc(me.user.name)}" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;">연락처</label>
            <input id="kp-acc-phone" class="kp-input" style="width:100%;" value="\${esc(me.user.phone || "")}" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-weight:700;display:block;">이메일</label>
            <input id="kp-acc-email" class="kp-input" style="width:100%;" value="\${esc(me.user.email || "")}" />
          </div>
          <div style="margin-bottom:1rem;">
            <label style="font-weight:700;display:block;">신규 비밀번호 (변경 시에만 입력)</label>
            <input id="kp-acc-newpw" type="password" class="kp-input" style="width:100%;" placeholder="변경할 비밀번호" />
          </div>
          <button class="kp-btn" onclick="kpSaveAccountProfile()">계정정보 저장</button>
        </div>

        <div class="kp-card">
          <div class="kp-card-title"><span>📍 저장된 배송지 관리 (\${addrs.length}곳)</span></div>
          <table class="kp-table" style="margin-bottom:1rem;">
            <thead><tr><th>별칭</th><th>수령인/연락처</th><th>주소</th></tr></thead>
            <tbody>
              \${addrs.map(a => \`
                <tr>
                  <td><strong>\${esc(a.alias)}</strong> \${a.is_default ? '<span class="kp-status st-SHIPPING">기본</span>' : ''}</td>
                  <td>\${esc(a.recipient_name)}<br/><small>\${esc(a.phone)}</small></td>
                  <td>\${esc(a.address1)} \${esc(a.address2 || "")}</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;margin-bottom:0.5rem;">
            <input id="kp-new-addr-alias" class="kp-input" placeholder="배송지 별칭 (예: 제2창고)" />
            <input id="kp-new-addr-rec" class="kp-input" placeholder="수령인 성명" />
          </div>
          <div style="display:grid;grid-template-columns:1fr 2fr;gap:0.5rem;margin-bottom:0.5rem;">
            <input id="kp-new-addr-phone" class="kp-input" placeholder="연락처" />
            <input id="kp-new-addr-addr1" class="kp-input" placeholder="배송지 주소" />
          </div>
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpAddAddress()">+ 신규 배송지 등록</button>
        </div>
      </div>
    \`;
  }

  // A.11 Customer Support (공지사항 & 시스템 요청사항)
  function renderSupport() {
    const notices = state.noticesData?.notices || [];
    const requests = state.requestsData?.requests || [];
    const isAdmin = state.me?.isAdmin;

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">📢 고객센터 — 공지사항 & 시스템 요청사항 (Q&A)</h1>
        </div>
        \${isAdmin ? \`<button class="kp-btn kp-btn-accent kp-btn-sm" onclick="kpOpenNewNoticeModal()">+ 본사 공지사항 작성</button>\` : ""}
      </div>

      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title"><span>📌 공지사항 및 납세증명서 (\${notices.length}건)</span></div>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            \${notices.map(n => \`
              <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;background:\${n.is_pinned?'var(--brand-light)':'var(--surface)'}">
                <div style="display:flex;justify-content:space-between;font-weight:800;">
                  <span>[\${esc(n.board_type)}] \${esc(n.title)}</span>
                  <small style="color:var(--text-muted)">\${esc((n.created_at||"").slice(0,10))}</small>
                </div>
                <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:0.35rem;">\${esc(n.content)}</p>
              </div>
            \`).join("")}
          </div>
        </div>

        <div class="kp-card">
          <div class="kp-card-title">
            <span>💬 시스템 요청사항 / 문의 내역 (\${requests.length}건)</span>
          </div>
          <div style="margin-bottom:1rem;padding:0.8rem;background:var(--surface-alt);border-radius:8px;">
            <div style="display:flex;gap:0.4rem;margin-bottom:0.4rem;">
              <select id="kp-req-cat" class="kp-select">
                <option value="DELIVERY">납기/출고 문의</option>
                <option value="PRICE">단가/조색 문의</option>
                <option value="SYSTEM">시스템/계정 요청</option>
              </select>
              <input id="kp-req-title" class="kp-input" style="flex:1;" placeholder="문의 제목 입력" />
            </div>
            <div style="display:flex;gap:0.4rem;">
              <input id="kp-req-content" class="kp-input" style="flex:1;" placeholder="상세 요청 내용을 입력하세요" />
              <button class="kp-btn kp-btn-sm" onclick="kpSubmitRequest()">문의 등록</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            \${requests.map(rq => \`
              <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>[\${esc(rq.category)}] \${esc(rq.title)} <small style="color:var(--text-muted)">(\${esc(rq.agency_name)})</small></strong>
                  <span class="kp-status st-\${rq.status==='ANSWERED'?'SHIPPING':'PENDING'}">\${rq.status==='ANSWERED'?'답변완료':'답변대기'}</span>
                </div>
                <div style="font-size:0.84rem;margin-top:0.3rem;">\${esc(rq.content)}</div>
                \${rq.answer_content ? \`
                  <div style="margin-top:0.5rem;padding:0.6rem;background:var(--success-bg);border-radius:6px;font-size:0.83rem;">
                    <strong>↳ 본사 답변 (\${esc(rq.answered_by_name)}):</strong> \${esc(rq.answer_content)}
                  </div>
                \` : isAdmin ? \`
                  <div style="margin-top:0.5rem;display:flex;gap:0.4rem;">
                    <input id="kp-ans-\${esc(rq.id)}" class="kp-input" style="flex:1;" placeholder="본사 답변 입력" />
                    <button class="kp-btn kp-btn-sm" onclick="kpAnswerRequest('\${esc(rq.id)}')">답변저장</button>
                  </div>
                \` : ""}
              </div>
            \`).join("")}
          </div>
        </div>
      </div>
    \`;
  }

  // =========================================================================
  // B. DAV HQ ADMIN VIEWS (통합 관제 대시보드, 대리점, 제품/계약단가, 채권, 감사로그)
  // =========================================================================
  function renderAdminDashboard() {
    const ad = state.adminDash;
    if (!ad) return "<div class='kp-card'>본사 통합 대시보드 로딩 중...</div>";
    const k = ad.kpis;
    const p = ad.pipeline;
    const td = ad.todos;

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🛡️ DAV 본사 전사 통합 관제 대시보드</h1>
          <p style="font-size:0.86rem;color:var(--text-muted);">
            전국 대리점 주문 파이프라인, 매출 순위, 채권 연령 리스크, 휴면 징후 및 안전재고를 한눈에 관제합니다.
          </p>
        </div>
        <div style="display:flex;gap:0.4rem;">
          <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpExportAdminRankingCsv()">📥 대리점 매출/채권 현황 엑셀 다운로드</button>
        </div>
      </div>

      <!-- Company-wide KPIs -->
      <div class="kp-kpi-grid">
        <div class="kp-kpi-card" onclick="kpGoTab('admin-orders')">
          <div class="kp-kpi-label"><span>이번 달 전사 주문액</span><span>\${fmt(k.monthOrderCount)}건</span></div>
          <div class="kp-kpi-val">\${fmt(k.monthOrderAmount)} 원</div>
          <div class="kp-kpi-sub"><span>이번 주: \${fmt(k.weekOrderAmount)}원</span><span>오늘: \${fmt(k.todayOrderCount)}건</span></div>
        </div>
        <div class="kp-kpi-card" onclick="kpGoTab('purchases')">
          <div class="kp-kpi-label"><span>이번 달 출고 확정액</span><span>\${fmt(k.monthShipmentCount)}건</span></div>
          <div class="kp-kpi-val" style="color:var(--brand)">\${fmt(k.monthShipmentAmount)} 원</div>
          <div class="kp-kpi-sub"><span>전사 출고 완료 기준</span><span>→</span></div>
        </div>
        <div class="kp-kpi-card" onclick="kpFilterOrderStatus('PENDING');kpGoTab('admin-orders')">
          <div class="kp-kpi-label"><span>신규 접수 대기</span><span>즉시 출고지시 필요</span></div>
          <div class="kp-kpi-val" style="color:var(--accent)">\${fmt(k.pendingOrderCount)} 건</div>
          <div class="kp-kpi-sub"><span>납기지연 주의: \${p.DELAYED}건</span><span>→</span></div>
        </div>
        <div class="kp-kpi-card" onclick="kpGoTab('admin-receivables')">
          <div class="kp-kpi-label"><span>전체 미수금 총액</span><span>60일+ 연체 포함</span></div>
          <div class="kp-kpi-val">\${fmt(k.totalReceivables)} 원</div>
          <div class="kp-kpi-sub"><span>장기연체(61일+): <strong style="color:var(--danger)">\${fmt(k.overdueReceivables)}원</strong></span><span>→</span></div>
        </div>
      </div>

      <!-- Company-wide Pipeline + Delay Alert -->
      <div class="kp-card">
        <div class="kp-card-title">
          <span>🚚 전사 주문 파이프라인 현황 (납기 임박/지연 위험: <strong style="color:var(--danger)">\${p.DELAYED}건</strong>)</span>
        </div>
        <div class="kp-pipeline">
          <div class="kp-pipe-step" onclick="kpFilterOrderStatus('PENDING');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">접수대기</div>
            <div class="kp-pipe-count">\${p.PENDING}건</div>
          </div>
          <div class="kp-pipe-step" onclick="kpFilterOrderStatus('PREPARING');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">제품준비</div>
            <div class="kp-pipe-count">\${p.PREPARING}건</div>
          </div>
          <div class="kp-pipe-step" onclick="kpFilterOrderStatus('READY_TO_SHIP');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">배송준비(부분출고)</div>
            <div class="kp-pipe-count">\${p.READY_TO_SHIP}건</div>
          </div>
          <div class="kp-pipe-step" onclick="kpFilterOrderStatus('SHIPPING');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">배송중</div>
            <div class="kp-pipe-count">\${p.SHIPPING}건</div>
          </div>
          <div class="kp-pipe-step" onclick="kpFilterOrderStatus('DELIVERED');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">배송완료</div>
            <div class="kp-pipe-count">\${p.DELIVERED}건</div>
          </div>
          <div class="kp-pipe-step cancel-step" onclick="kpFilterOrderStatus('CANCEL_REQUESTED');kpGoTab('admin-orders')">
            <div class="kp-pipe-name">취소요청 대기</div>
            <div class="kp-pipe-count">\${p.CANCEL_REQUESTED}건</div>
          </div>
        </div>
      </div>

      <!-- Admin Actionable To-Do & Receivable Risk -->
      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title"><span>🚨 본사 즉시 처리 할 일 (To-Do 워크플로우)</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
            <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;" onclick="kpFilterOrderStatus('PENDING');kpGoTab('admin-orders')">
              <div style="font-size:0.82rem;color:var(--text-muted);">미확인 접수대기 주문</div>
              <div style="font-size:1.4rem;font-weight:900;color:var(--brand);">\${(td.unconfirmedOrders||[]).length} 건</div>
            </div>
            <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;" onclick="kpFilterOrderStatus('CANCEL_REQUESTED');kpGoTab('admin-orders')">
              <div style="font-size:0.82rem;color:var(--text-muted);">대리점 취소 요청 승인대기</div>
              <div style="font-size:1.4rem;font-weight:900;color:var(--danger);">\${(td.cancelRequests||[]).length} 건</div>
            </div>
            <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;" onclick="kpGoTab('admin-agencies')">
              <div style="font-size:0.82rem;color:var(--text-muted);">신규 대리점 가입 승인대기</div>
              <div style="font-size:1.4rem;font-weight:900;color:var(--accent);">\${(td.pendingAgencies||[]).length} 곳</div>
            </div>
            <div style="padding:0.8rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;" onclick="kpGoTab('support')">
              <div style="font-size:0.82rem;color:var(--text-muted);">시스템 요청사항 미답변</div>
              <div style="font-size:1.4rem;font-weight:900;color:var(--warn);">\${(td.openRequests||[]).length} 건</div>
            </div>
          </div>
        </div>

        <div class="kp-card">
          <div class="kp-card-title">
            <span>⚠️ 미수금 위험 관리 (여신한도 초과 & 장기 연체 대리점)</span>
            <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('admin-receivables')">채권관리 →</button>
          </div>
          <table class="kp-table">
            <thead><tr><th>대리점명</th><th class="num">총 채권잔액</th><th class="num">한도소진율</th><th class="num">61일+ 연체액</th><th class="num">180일 초과</th></tr></thead>
            <tbody>
              \${(ad.riskAgencies || []).map(ra => \`
                <tr>
                  <td><strong>\${esc(ra.agencyName)}</strong></td>
                  <td class="num"><strong>\${fmt(ra.totalDebt)}원</strong></td>
                  <td class="num"><span class="kp-status st-\${ra.isOverLimit?'CANCEL_REQUESTED':'SHIPPING'}">\${ra.usagePct}%</span></td>
                  <td class="num" style="color:\${ra.overdueAmt>0?'var(--danger)':'inherit'}">\${fmt(ra.overdueAmt)}원</td>
                  <td class="num" style="color:\${ra.ageOver180>0?'var(--danger)':'inherit'};font-weight:800;">\${fmt(ra.ageOver180)}원</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Agency Sales Ranking & Dormant/Low-stock Alerts -->
      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title"><span>🏆 대리점별 매출 순위 및 전기 대비 증감</span></div>
          <table class="kp-table">
            <thead><tr><th>순위 / 대리점</th><th>영업소</th><th class="num">당월 주문액</th><th class="num">당월 출고확정액</th><th class="num">전월 대비</th><th>관점전환</th></tr></thead>
            <tbody>
              \${(ad.agencyRanking || []).map((rk, idx) => \`
                <tr>
                  <td><strong>#\${idx+1} \${esc(rk.name)}</strong></td>
                  <td>\${esc(rk.branchName)}</td>
                  <td class="num">\${fmt(rk.octOrderAmount)}원</td>
                  <td class="num"><strong>\${fmt(rk.octShipmentAmount)}원</strong></td>
                  <td class="num" style="color:\${rk.growthPct>=0?'var(--success)':'var(--danger)'};font-weight:800;">
                    \${rk.growthPct>=0?'+':''}\${rk.growthPct}%
                  </td>
                  <td><button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpSwitchViewAs('\${esc(rk.agencyId)}')">대리점화면 보기</button></td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>

        <div class="kp-card">
          <div class="kp-card-title"><span>📉 거래 휴면/이탈 징후 대리점 & 안전재고 부족 품목</span></div>
          <div style="margin-bottom:0.85rem;">
            <div style="font-size:0.83rem;font-weight:800;margin-bottom:0.35rem;">거래 휴면 / 주문 감소 징후 대리점</div>
            <table class="kp-table">
              <thead><tr><th>대리점</th><th>최종주문일</th><th>무주문 경과</th><th>상태진단</th></tr></thead>
              <tbody>
                \${(ad.dormantAgencies || []).map(da => \`
                  <tr>
                    <td><strong>\${esc(da.name)}</strong></td>
                    <td>\${esc(da.lastOrderAt)}</td>
                    <td><strong>\${da.daysSinceOrder}일 경과</strong></td>
                    <td><span class="kp-status st-CANCEL_REQUESTED">\${esc(da.status)}</span></td>
                  </tr>
                \`).join("")}
              </tbody>
            </table>
          </div>
          <div>
            <div style="font-size:0.83rem;font-weight:800;margin-bottom:0.35rem;color:var(--danger);">⚠️ 안전재고 미달 품목 경고 (\${(ad.lowStockProducts||[]).length}종)</div>
            <table class="kp-table">
              <thead><tr><th>품목코드</th><th>품목명</th><th class="num">현재재고</th><th class="num">안전재고</th></tr></thead>
              <tbody>
                \${(ad.lowStockProducts || []).map(lp => \`
                  <tr>
                    <td><strong>\${esc(lp.code)}</strong></td>
                    <td>\${esc(lp.name)}</td>
                    <td class="num" style="color:var(--danger);font-weight:900;">\${fmt(lp.stock_qty)} \${esc(lp.unit)}</td>
                    <td class="num">\${fmt(lp.safety_stock_qty)} \${esc(lp.unit)}</td>
                  </tr>
                \`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    \`;
  }

  // B.3 Admin Agencies Management
  function renderAdminAgencies() {
    const ags = state.adminAgencies?.agencies || [];
    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🏢 대리점 기준정보 및 가입 승인 관리</h1>
        </div>
      </div>
      <div class="kp-card">
        <table class="kp-table">
          <thead>
            <tr>
              <th>코드</th>
              <th>대리점명 / 사업자번호</th>
              <th>대표자 / 연락처</th>
              <th>담당영업소 / 영업사원</th>
              <th>상태</th>
              <th class="num">여신한도</th>
              <th class="num">현재채권잔액</th>
              <th>결제조건</th>
              <th>관리액션</th>
            </tr>
          </thead>
          <tbody>
            \${ags.map(a => \`
              <tr>
                <td><strong>\${esc(a.code)}</strong></td>
                <td><strong>\${esc(a.name)}</strong><br/><small>\${esc(a.biz_no)}</small></td>
                <td>\${esc(a.ceo_name)}<br/><small>\${esc(a.phone || "")}</small></td>
                <td>\${esc(a.branch_name)} / \${esc(a.sales_rep_name || "박영업 과장")}</td>
                <td><span class="kp-status st-\${a.status==='ACTIVE'?'SHIPPING':a.status==='PENDING'?'PENDING':'CANCEL_REQUESTED'}">\${esc(a.status)}</span></td>
                <td class="num">\${fmt(a.credit_limit)}원</td>
                <td class="num"><strong>\${fmt(a.current_receivable)}원</strong></td>
                <td>\${esc(a.payment_terms)}</td>
                <td>
                  <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
                    \${a.status === "PENDING" ? \`<button class="kp-btn kp-btn-sm" onclick="kpApproveAgency('\${esc(a.id)}')">가입승인</button>\` : ""}
                    <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpSwitchViewAs('\${esc(a.id)}')">대리점관점 전환</button>
                  </div>
                </td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  // B.4 Admin Products & Agency Contract Price Matrix
  function renderAdminProducts() {
    const pr = state.adminPrices;
    if (!pr) return "<div class='kp-card'>제품 및 계약단가 로딩 중...</div>";
    const ags = state.me?.allAgencies || [];

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">🏷️ 제품 마스터 & 대리점별 계약 단가 관리</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">대리점별로 설정된 계약단가는 주문 제출 시 서버에서 강제 적용됩니다.</p>
        </div>
        <div style="display:flex;gap:0.5rem;align-items:center;">
          <label style="font-weight:800;">계약단가 대상 대리점:</label>
          <select class="kp-select" onchange="kpLoadAdminPricesForAgency(this.value)">
            \${ags.map(a => \`<option value="\${esc(a.id)}" \${pr.agencyId===a.id?'selected':''}>\${esc(a.name)} (\${esc(a.code)})</option>\`).join("")}
          </select>
        </div>
      </div>

      <div class="kp-card">
        <table class="kp-table">
          <thead>
            <tr>
              <th>제품코드</th>
              <th>제품명 / 규격</th>
              <th>상비구분</th>
              <th class="num">표준단가(원)</th>
              <th class="num">현재 적용단가(원)</th>
              <th>대리점 전용 계약단가 변경</th>
            </tr>
          </thead>
          <tbody>
            \${(pr.rows || []).map(r => \`
              <tr>
                <td><strong>\${esc(r.code)}</strong></td>
                <td>\${esc(r.name)}<br/><small style="color:var(--text-muted)">\${esc(r.spec_summary)}</small></td>
                <td><span class="kp-status st-PREPARING">\${esc(STOCK_LABELS[r.stock_type] || r.stock_type)}</span></td>
                <td class="num">\${fmt(r.standard_price)}원</td>
                <td class="num"><strong style="color:var(--brand)">\${fmt(r.effective_price)}원</strong></td>
                <td>
                  <div style="display:flex;gap:0.35rem;">
                    <input id="kp-cp-\${esc(r.id)}" type="number" class="kp-input" style="width:120px;text-align:right;" value="\${r.effective_price}" />
                    <button class="kp-btn kp-btn-sm" onclick="kpSaveContractPrice('\${esc(pr.agencyId)}', '\${esc(r.id)}')">단가적용</button>
                  </div>
                </td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  // B.5 Admin Receivables & Payment Recording
  function renderAdminReceivables(rData) {
    const r = rData || state.receivablesData || { rows: [] };
    const ags = state.me?.allAgencies || [];

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">💰 본사 채권 연령 관리 및 입금 등록</h1>
        </div>
      </div>

      <div class="kp-card">
        <div class="kp-card-title"><span>➕ 대리점 입금(현금/어음/카드) 신규 등록</span></div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
          <select id="kp-pay-ag" class="kp-select">
            \${ags.map(a => \`<option value="\${esc(a.id)}">\${esc(a.name)}</option>\`).join("")}
          </select>
          <input id="kp-pay-date" type="date" class="kp-input" value="2026-10-25" />
          <select id="kp-pay-type" class="kp-select">
            <option value="CASH">현금 입금</option>
            <option value="NOTE">전자어음 입금</option>
            <option value="CARD">법인카드 결제</option>
          </select>
          <input id="kp-pay-amt" type="number" class="kp-input" placeholder="입금액(원)" value="5000000" />
          <input id="kp-pay-issuer" class="kp-input" placeholder="은행/발행인" value="신한은행" />
          <input id="kp-pay-memo" class="kp-input" placeholder="적요/어음번호" value="10월분 물품대금 입금" />
          <button class="kp-btn" onclick="kpRecordAdminPayment()">입금 반영</button>
        </div>
      </div>

      <div class="kp-card">
        <div class="kp-card-title"><span>📊 전 대리점 채권 잔액 및 연령 현황 (2026-10)</span></div>
        <table class="kp-table">
          <thead>
            <tr>
              <th>대리점명</th>
              <th class="num">여신한도</th>
              <th class="num">외상매입금</th>
              <th class="num">어음잔액</th>
              <th class="num">1~30일</th>
              <th class="num">31~60일</th>
              <th class="num">61~180일</th>
              <th class="num" style="color:var(--danger)">180일 초과</th>
              <th>조회서</th>
            </tr>
          </thead>
          <tbody>
            \${(r.rows || []).map(row => \`
              <tr>
                <td><strong>\${esc(row.agency_name)}</strong> (\${esc(row.agency_code)})</td>
                <td class="num">\${fmt(row.credit_limit)}원</td>
                <td class="num"><strong>\${fmt(row.accounts_payable)}원</strong></td>
                <td class="num">\${fmt(row.notes_payable)}원</td>
                <td class="num">\${fmt(row.age_1_30)}원</td>
                <td class="num">\${fmt(row.age_31_60)}원</td>
                <td class="num">\${fmt(Number(row.age_61_90)+Number(row.age_91_120)+Number(row.age_121_150)+Number(row.age_151_180))}원</td>
                <td class="num" style="color:var(--danger);font-weight:800;">\${fmt(row.age_over_180)}원</td>
                <td><button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpSwitchViewAs('\${esc(row.agency_id)}');kpGoTab('receivables')">조회서 보기</button></td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  // B.6 Admin Audit Logs
  function renderAdminAuditLogs() {
    const logs = state.auditLogs?.logs || [];
    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">📋 시스템 보안 감사 로그 (Audit Trail)</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">누가, 언제, 어떤 대리점의 주문·단가·채권·계정을 변경했는지 모든 이력을 불변 기록합니다.</p>
        </div>
      </div>
      <div class="kp-card">
        <table class="kp-table">
          <thead>
            <tr><th>일시(UTC)</th><th>수행자 (역할)</th><th>작업코드</th><th>대상대리점</th><th>변경 요약</th><th>IP</th></tr>
          </thead>
          <tbody>
            \${logs.map(l => \`
              <tr>
                <td>\${esc((l.created_at||"").replace("T"," ").slice(0,19))}</td>
                <td><strong>\${esc(l.actor_name)}</strong> <small>(\${esc(l.actor_role)})</small></td>
                <td><span class="kp-status st-PREPARING">\${esc(l.action)}</span></td>
                <td>\${esc(l.agency_id || "전사공통")}</td>
                <td>\${esc(l.summary)}</td>
                <td>\${esc(l.ip_address)}</td>
              </tr>
            \`).join("")}
          </tbody>
        </table>
      </div>
    \`;
  }

  function render() {
    const root = document.getElementById("kp-app");
    if (!root) return;
    if (!state.me) {
      root.innerHTML = renderLogin();
      return;
    }

    let bodyHtml = "";
    switch (state.activeTab) {
      case "dashboard": bodyHtml = renderAgencyDashboard(); break;
      case "admin-dashboard": bodyHtml = renderAdminDashboard(); break;
      case "order-new": bodyHtml = renderOrderNew(); break;
      case "cart": bodyHtml = renderCartAndCheckout(); break;
      case "orders": bodyHtml = renderOrdersList(false); break;
      case "admin-orders": bodyHtml = renderOrdersList(true); break;
      case "purchases": bodyHtml = renderPurchases(); break;
      case "shipments": bodyHtml = renderShipmentsAndUnshipped(); break;
      case "payments": bodyHtml = renderPayments(); break;
      case "receivables": bodyHtml = renderReceivables(); break;
      case "admin-receivables": bodyHtml = renderReceivables(); break;
      case "docs": bodyHtml = renderDocsCenter(); break;
      case "account": bodyHtml = renderAccountSettings(); break;
      case "support":
      case "admin-support": bodyHtml = renderSupport(); break;
      case "admin-agencies": bodyHtml = renderAdminAgencies(); break;
      case "admin-products": bodyHtml = renderAdminProducts(); break;
      case "admin-audit": bodyHtml = renderAdminAuditLogs(); break;
      default: bodyHtml = renderAgencyDashboard();
    }

    root.innerHTML = renderHeader() + \`<main class="kp-container">\${bodyHtml}</main>\`;
  }

  // =========================================================================
  // GLOBAL INTERACTIVE HANDLERS
  // =========================================================================
  window.kpSetLang = function(lang) {
    state.lang = lang;
    localStorage.setItem("kp_lang", lang);
    render();
  };
  window.kpToggleTheme = function() {
    state.theme = state.theme === "light" ? "dark" : "light";
    localStorage.setItem("kp_theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
    render();
  };
  window.kpCycleFontSize = function() {
    const order = ["normal", "large", "xlarge"];
    state.fontSize = order[(order.indexOf(state.fontSize) + 1) % order.length];
    localStorage.setItem("kp_fontsize", state.fontSize);
    document.documentElement.setAttribute("data-fontsize", state.fontSize);
    render();
  };
  window.kpToggleChartTable = function() {
    state.showChartTable = !state.showChartTable;
    render();
  };
  window.kpQuickLogin = async function(loginId, password) {
    try {
      await api("/auth/login", { method: "POST", body: { loginId, password } });
      localStorage.setItem("kp_saved_id", loginId);
      state.viewAsAgencyId = "";
      await init();
    } catch (e) {
      alert(e.message);
    }
  };
  window.kpSubmitLogin = async function(ev) {
    ev.preventDefault();
    const loginId = document.getElementById("kp-login-id").value;
    const password = document.getElementById("kp-login-pw").value;
    if (document.getElementById("kp-save-id")?.checked) {
      localStorage.setItem("kp_saved_id", loginId);
    }
    await window.kpQuickLogin(loginId, password);
  };
  window.kpLogout = async function() {
    await api("/auth/logout", { method: "POST" });
    state.me = null;
    state.viewAsAgencyId = "";
    render();
  };
  window.kpSwitchViewAs = async function(agencyId) {
    state.viewAsAgencyId = agencyId || "";
    state.agencyDash = null;
    state.productsData = null;
    state.ordersData = null;
    state.cartData = null;
    state.purchasesData = null;
    state.shipmentsData = null;
    state.receivablesData = null;
    state.paymentsData = null;
    state.me = await api("/auth/me");
    if (agencyId && state.activeTab.startsWith("admin-")) {
      await loadTabData("dashboard");
    } else {
      await loadTabData(state.activeTab);
    }
    prefetchCoreTabs();
  };
  window.kpSetPeriod = async function(p) {
    state.period = p;
    if (p === "1w") { state.from = "2026-10-18"; state.to = "2026-10-25"; }
    else if (p === "1m") { state.from = "2026-10-01"; state.to = "2026-10-31"; }
    else if (p === "quarter") { state.from = "2026-08-01"; state.to = "2026-10-31"; }
    await loadTabData(state.activeTab, true);
  };
  window.kpDrillOrders = async function(status) {
    state.orderFilter.status = status;
    await loadTabData("orders", true);
  };
  window.kpFilterOrderStatus = async function(status) {
    state.orderFilter.status = status;
    await loadTabData(state.activeTab, true);
  };
  window.kpGlobalSearch = async function() {
    const q = document.getElementById("kp-global-q")?.value || "";
    state.productFilter.q = q;
    state.productFilter.favoriteOnly = false;
    state.productFilter.recentOnly = false;
    await loadTabData("order-new", true);
  };
  window.kpFilterQuick = async function(mode) {
    state.productFilter.favoriteOnly = mode === "fav";
    state.productFilter.recentOnly = mode === "recent";
    await loadTabData("order-new", true);
  };
  window.kpSetProductStockType = async function(st) {
    state.productFilter.stockType = st;
    await loadTabData("order-new", true);
  };
  window.kpResetProductFilter = async function(st) {
    state.productFilter = { q: "", inResultQ: "", stockType: "ALL", categoryId: "", spec: "", sort: "accuracy", favoriteOnly: false, recentOnly: false };
    await loadTabData("order-new", true);
  };
  window.kpToggleFav = async function(productId) {
    await api("/products/" + encodeURIComponent(productId) + "/favorite", { method: "POST" });
    await loadTabData("order-new");
  };
  window.kpToggleSelectProduct = function(pid, checked, defaultSpecId) {
    state.selectedProducts[pid] = { ...(state.selectedProducts[pid] || { qty: 10, specId: defaultSpecId }), checked };
  };
  window.kpSetProductQty = function(pid, qty, defaultSpecId) {
    state.selectedProducts[pid] = { ...(state.selectedProducts[pid] || { checked: true, specId: defaultSpecId }), qty: Number(qty || 1) };
  };
  window.kpSetProductSpec = function(pid, specId) {
    state.selectedProducts[pid] = { ...(state.selectedProducts[pid] || { checked: true, qty: 10 }), specId };
  };
  window.kpQuickAddCart = async function(productId, specId, quantity) {
    await api("/cart", { method: "PUT", body: { action: "upsert", productId, specId: specId || null, quantity: Number(quantity || 10) } });
    alert("장바구니에 담았습니다.");
    await loadTabData(state.activeTab);
  };
  window.kpQuickAddRow = async function(pid, defaultSpecId) {
    const sel = state.selectedProducts[pid] || { qty: 10, specId: defaultSpecId };
    await window.kpQuickAddCart(pid, sel.specId || defaultSpecId, sel.qty || 10);
  };
  window.kpAddSelectedProductsToCart = async function(goCheckout) {
    const entries = Object.entries(state.selectedProducts).filter(([, v]) => v.checked);
    if (!entries.length) {
      alert("품목을 먼저 선택해 주세요.");
      return;
    }
    for (const [pid, v] of entries) {
      await api("/cart", { method: "PUT", body: { action: "upsert", productId: pid, specId: v.specId || null, quantity: v.qty || 10 } });
    }
    state.selectedProducts = {};
    if (goCheckout) {
      await loadTabData("cart");
    } else {
      alert(entries.length + "개 품목을 장바구니에 담았습니다.");
      await loadTabData("order-new");
    }
  };
  window.kpAddAllFrequentToCart = async function() {
    const list = state.agencyDash?.frequentProducts || [];
    for (const fp of list) {
      await api("/cart", { method: "PUT", body: { action: "upsert", productId: fp.product_id, specId: fp.spec_id || null, quantity: 10 } });
    }
    await loadTabData("cart");
  };
  window.kpUpdateCartQty = async function(cartId, quantity) {
    await api("/cart", { method: "PUT", body: { action: "updateQty", cartId, quantity: Number(quantity || 1) } });
    await loadTabData("cart");
  };
  window.kpRemoveCartItem = async function(cartId) {
    await api("/cart", { method: "PUT", body: { action: "remove", cartIds: [cartId] } });
    await loadTabData("cart");
  };
  window.kpClearCart = async function() {
    await api("/cart", { method: "PUT", body: { action: "clear" } });
    await loadTabData("cart");
  };
  window.kpSaveCartBundle = async function() {
    const name = prompt("임시보관함 이름을 입력하세요:", "정기발주 보관함 " + new Date().toISOString().slice(0, 10));
    if (!name) return;
    await api("/cart/bundles", { method: "POST", body: { action: "save", bundleName: name } });
    await loadTabData("cart");
  };
  window.kpLoadBundle = async function(bundleName) {
    await api("/cart/bundles", { method: "POST", body: { action: "load", bundleName } });
    await loadTabData("cart");
  };
  window.kpDeleteBundle = async function(bundleName) {
    await api("/cart/bundles", { method: "POST", body: { action: "delete", bundleName } });
    await loadTabData("cart");
  };
  window.kpSelectSavedAddress = function(idx) {
    if (idx === "new") {
      document.getElementById("kp-ord-rec").value = "";
      document.getElementById("kp-ord-phone").value = "";
      document.getElementById("kp-ord-addr1").value = "";
      document.getElementById("kp-ord-addr2").value = "";
      document.getElementById("kp-ord-memo").value = "";
      return;
    }
    const a = (state.cartData?.addresses || [])[Number(idx)];
    if (!a) return;
    document.getElementById("kp-ord-rec").value = a.recipient_name || "";
    document.getElementById("kp-ord-phone").value = a.phone || "";
    document.getElementById("kp-ord-addr1").value = a.address1 || "";
    document.getElementById("kp-ord-addr2").value = a.address2 || "";
    document.getElementById("kp-ord-memo").value = a.default_memo || "";
  };
  window.kpOpenOrderConfirmModal = function() {
    const c = state.cartData;
    if (!c || !(c.items || []).length) {
      alert("장바구니에 주문할 품목이 없습니다.");
      return;
    }
    const rec = document.getElementById("kp-ord-rec")?.value || "";
    const phone = document.getElementById("kp-ord-phone")?.value || "";
    const addr1 = document.getElementById("kp-ord-addr1")?.value || "";
    const addr2 = document.getElementById("kp-ord-addr2")?.value || "";
    const reqDate = document.getElementById("kp-ord-date")?.value || "2026-10-30";
    const memo = document.getElementById("kp-ord-memo")?.value || "";

    openModal(\`
      <h2 style="font-size:1.25rem;font-weight:900;margin-bottom:0.85rem;">✅ 발주 제출 전 최종 확인</h2>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:0.85rem;">
        서버의 대리점 전용 계약단가로 최종 산출된 내역입니다. 제출 즉시 주문번호가 발급됩니다.
      </p>
      <div style="background:var(--surface-alt);padding:0.85rem;border-radius:8px;margin-bottom:0.85rem;font-size:0.86rem;">
        <div><strong>납품요청일:</strong> \${esc(reqDate)} &nbsp;|&nbsp; <strong>수령인:</strong> \${esc(rec)} (\${esc(phone)})</div>
        <div><strong>배송지:</strong> \${esc(addr1)} \${esc(addr2)}</div>
        <div><strong>배송메모:</strong> \${esc(memo || "-")}</div>
      </div>
      <table class="kp-table" style="margin-bottom:1rem;">
        <thead><tr><th>품목</th><th class="num">수량</th><th class="num">계약단가</th><th class="num">합계(VAT포함)</th></tr></thead>
        <tbody>
          \${c.items.map(it => \`
            <tr>
              <td><strong>\${esc(it.product_code)}</strong> (\${esc(it.spec_name || it.spec_summary)})</td>
              <td class="num">\${fmt(it.quantity)} BOX</td>
              <td class="num">\${fmt(it.unit_price)}원</td>
              <td class="num"><strong>\${fmt(it.total_amount)}원</strong></td>
            </tr>
          \`).join("")}
        </tbody>
      </table>
      <div style="text-align:right;font-size:1.15rem;font-weight:900;color:var(--brand);margin-bottom:1rem;">
        최종 발주 합계금액: \${fmt(c.summary.totalAmount)} 원 (부가세 포함)
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">돌아가기</button>
        <button class="kp-btn kp-btn-accent" onclick="kpConfirmSubmitOrder()">🚀 발주 확정 및 주문번호 발급</button>
      </div>
    \`);
  };
  window.kpConfirmSubmitOrder = async function() {
    const body = {
      orderType: document.getElementById("kp-ord-type")?.value || "일반주문",
      requestedDeliveryDate: document.getElementById("kp-ord-date")?.value || "2026-10-30",
      recipientName: document.getElementById("kp-ord-rec")?.value || "",
      recipientPhone: document.getElementById("kp-ord-phone")?.value || "",
      shippingAddress1: document.getElementById("kp-ord-addr1")?.value || "",
      shippingAddress2: document.getElementById("kp-ord-addr2")?.value || "",
      deliveryMemo: document.getElementById("kp-ord-memo")?.value || "",
    };
    const res = await api("/orders", { method: "POST", body });
    window.kpCloseModal();
    alert("주문이 정상 접수되었습니다! 발급 주문번호: #" + res.orderNo);
    await loadTabData("orders");
  };
  window.kpReorder = async function(orderId) {
    const res = await api("/orders/" + encodeURIComponent(orderId) + "/reorder", { method: "POST" });
    alert("주문 #" + res.orderNo + "의 품목 " + res.copiedCount + "건을 장바구니에 그대로 복사했습니다.");
    await loadTabData("cart");
  };
  window.kpCancelOrder = async function(orderId, currentStatus) {
    const msg = currentStatus === "PENDING"
      ? "접수대기 상태 주문을 즉시 취소하시겠습니까? 취소 사유를 입력해 주세요:"
      : "이미 준비/진행 중인 주문입니다. 본사에 취소 요청을 접수할 사유를 입력해 주세요:";
    const reason = prompt(msg, "현장 일정/색상 변경");
    if (!reason) return;
    const res = await api("/orders/" + encodeURIComponent(orderId) + "/cancel", { method: "POST", body: { reason } });
    alert(res.status === "CANCELLED" ? "주문이 즉시 취소 처리되었습니다." : "본사 담당자에게 취소 요청이 접수되었습니다.");
    await loadTabData(state.activeTab);
  };
  window.kpOpenOrderDetailModal = async function(orderId) {
    const d = await api("/orders/" + encodeURIComponent(orderId));
    const o = d.order;
    openModal(\`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
        <h2 style="font-size:1.25rem;font-weight:900;">📦 주문 상세 내역 — #\${esc(o.order_no)}</h2>
        <span class="kp-status st-\${esc(o.status)}">\${esc(STATUS_LABELS[o.status] || o.status)}</span>
      </div>
      <div style="background:var(--surface-alt);padding:0.8rem;border-radius:8px;margin-bottom:0.85rem;font-size:0.85rem;">
        <div><strong>대리점:</strong> \${esc(o.agency_name)} &nbsp;|&nbsp; <strong>주문일시:</strong> \${esc((o.ordered_at||"").slice(0,16).replace("T"," "))}</div>
        <div><strong>납품요청일:</strong> \${esc(o.requested_delivery_date)} &nbsp;|&nbsp; <strong>수령인:</strong> \${esc(o.recipient_name)} (\${esc(o.recipient_phone)})</div>
        <div><strong>배송지:</strong> \${esc(o.shipping_address1)} \${esc(o.shipping_address2 || "")}</div>
      </div>
      <h3 style="font-size:0.95rem;font-weight:800;margin-bottom:0.4rem;">주문 품목 및 출고 현황</h3>
      <table class="kp-table" style="margin-bottom:1rem;">
        <thead><tr><th>제품코드</th><th>품명/규격</th><th class="num">주문수량</th><th class="num">출고/미출고</th><th class="num">단가</th><th class="num">합계(VAT)</th></tr></thead>
        <tbody>
          \${(d.items || []).map(it => \`
            <tr>
              <td><strong>\${esc(it.product_code)}</strong></td>
              <td>\${esc(it.product_name)}<br/><small>\${esc(it.spec_name)}</small></td>
              <td class="num">\${fmt(it.ordered_qty)}</td>
              <td class="num">\${fmt(it.shipped_qty)} / \${fmt(it.unshipped_qty)}</td>
              <td class="num">\${fmt(it.unit_price)}원</td>
              <td class="num"><strong>\${fmt(it.total_amount)}원</strong></td>
            </tr>
          \`).join("")}
        </tbody>
      </table>
      <h3 style="font-size:0.95rem;font-weight:800;margin-bottom:0.4rem;">주문 상태 변경 타임라인 이력</h3>
      <table class="kp-table" style="margin-bottom:1rem;">
        <thead><tr><th>일시</th><th>변경 상태</th><th>처리자</th><th>비고/사유</th></tr></thead>
        <tbody>
          \${(d.history || []).map(h => \`
            <tr>
              <td>\${esc((h.created_at||"").slice(0,16).replace("T"," "))}</td>
              <td>\${esc(h.from_status || "신규")} → <strong>\${esc(STATUS_LABELS[h.to_status] || h.to_status)}</strong></td>
              <td>\${esc(h.changed_by_name)}</td>
              <td>\${esc(h.note || "")}</td>
            </tr>
          \`).join("")}
        </tbody>
      </table>
      <div style="text-align:right;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">닫기</button>
      </div>
    \`);
  };

  // Admin Fulfillment Modal (Partial Shipment & Unshipped Reason)
  window.kpOpenAdminShipmentModal = async function(orderId) {
    const d = await api("/orders/" + encodeURIComponent(orderId));
    const o = d.order;
    const firstItem = (d.items || [])[0] || {};
    openModal(\`
      <h2 style="font-size:1.2rem;font-weight:900;margin-bottom:0.85rem;">🚚 본사 출고 지시 및 부분출고/운송장 등록 (#\${esc(o.order_no)})</h2>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-bottom:0.75rem;">
        <div>
          <label style="font-weight:700;display:block;">금회 출고 수량 (주문: \${firstItem.ordered_qty} / 잔량: \${firstItem.unshipped_qty})</label>
          <input id="kp-shp-qty" type="number" class="kp-input" style="width:100%;" value="\${firstItem.unshipped_qty || firstItem.ordered_qty}" />
        </div>
        <div>
          <label style="font-weight:700;display:block;">운송사 명칭</label>
          <input id="kp-shp-carrier" class="kp-input" style="width:100%;" value="대신화물" />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-bottom:0.75rem;">
        <div>
          <label style="font-weight:700;display:block;">운송장 / 배차번호</label>
          <input id="kp-shp-track" class="kp-input" style="width:100%;" value="DS-20261025-9901" />
        </div>
        <div>
          <label style="font-weight:700;display:block;">출고 제품 LOT 번호</label>
          <input id="kp-shp-lot" class="kp-input" style="width:100%;" value="LOT-202610-DAV791-08" />
        </div>
      </div>
      <div style="margin-bottom:0.85rem;">
        <label style="font-weight:700;display:block;">미출고 잔량 발생 시 사유 (대리점에 자동 알림 발송)</label>
        <input id="kp-shp-reason" class="kp-input" style="width:100%;" value="부분 선출고 완료, 잔량은 음성공장 익일 직송 예정" />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">취소</button>
        <button class="kp-btn kp-btn-accent" onclick="kpSubmitAdminShipment('\${esc(o.id)}')">출고 확정 및 대리점 알림 발송</button>
      </div>
    \`);
  };
  window.kpSubmitAdminShipment = async function(orderId) {
    const body = {
      shippedQty: Number(document.getElementById("kp-shp-qty")?.value || 0),
      carrierName: document.getElementById("kp-shp-carrier")?.value || "대신화물",
      trackingNo: document.getElementById("kp-shp-track")?.value || "",
      lotNo: document.getElementById("kp-shp-lot")?.value || "",
      unshippedReason: document.getElementById("kp-shp-reason")?.value || "",
    };
    const res = await api("/admin/orders/" + encodeURIComponent(orderId) + "/shipment", { method: "POST", body });
    window.kpCloseModal();
    alert("출고 지시가 완료되었습니다! (출고 확정 금액: " + fmt(res.totalShippedAmount) + "원)");
    await loadTabData(state.activeTab);
  };
  window.kpToggleAllAdminOrders = function(checked) {
    document.querySelectorAll(".kp-adm-ord-chk").forEach(el => { el.checked = checked; });
  };
  window.kpBulkAdminStatus = async function(toStatus) {
    const ids = Array.from(document.querySelectorAll(".kp-adm-ord-chk:checked")).map(el => el.value);
    if (!ids.length) {
      alert("상태를 변경할 주문을 체크해 주세요.");
      return;
    }
    await api("/admin/orders/status", { method: "PATCH", body: { orderIds: ids, toStatus, note: "관리자 일괄 상태 변경" } });
    alert(ids.length + "건의 주문 상태가 " + (STATUS_LABELS[toStatus] || toStatus) + "(으)로 변경되었습니다.");
    await loadTabData(state.activeTab);
  };
  window.kpApproveAgency = async function(agencyId) {
    await api("/admin/agencies/" + encodeURIComponent(agencyId), { method: "PUT", body: { status: "ACTIVE", paymentTerms: "월마감 익월말 현금" } });
    alert("대리점 가입 승인이 완료되었습니다.");
    await loadTabData("admin-agencies");
  };
  window.kpLoadAdminPricesForAgency = async function(agencyId) {
    state.adminPrices = await api("/admin/prices?agencyId=" + encodeURIComponent(agencyId));
    render();
  };
  window.kpSaveContractPrice = async function(agencyId, productId) {
    const val = Number(document.getElementById("kp-cp-" + productId)?.value || 0);
    await api("/admin/prices", { method: "PUT", body: { agencyId, productId, contractPrice: val } });
    alert("대리점 전용 계약단가가 " + fmt(val) + "원으로 저장되었습니다.");
    await window.kpLoadAdminPricesForAgency(agencyId);
  };
  window.kpRecordAdminPayment = async function() {
    const body = {
      agencyId: document.getElementById("kp-pay-ag")?.value,
      paymentDate: document.getElementById("kp-pay-date")?.value,
      paymentType: document.getElementById("kp-pay-type")?.value,
      amount: Number(document.getElementById("kp-pay-amt")?.value || 0),
      bankOrIssuer: document.getElementById("kp-pay-issuer")?.value,
      memo: document.getElementById("kp-pay-memo")?.value,
    };
    await api("/admin/payments", { method: "POST", body });
    alert("입금 내역이 등록되고 대리점 채권 잔액이 자동 차감되었습니다.");
    await loadTabData("admin-receivables");
  };
  window.kpSubmitReauth = async function(ev) {
    ev.preventDefault();
    const password = document.getElementById("kp-reauth-pw")?.value || "";
    await api("/auth/reverify", { method: "POST", body: { password } });
    await loadTabData("account");
  };
  window.kpSaveAccountProfile = async function() {
    const body = {
      name: document.getElementById("kp-acc-name")?.value,
      phone: document.getElementById("kp-acc-phone")?.value,
      email: document.getElementById("kp-acc-email")?.value,
      newPassword: document.getElementById("kp-acc-newpw")?.value || undefined,
    };
    await api("/account/profile", { method: "PUT", body });
    alert("계정 정보가 안전하게 변경되었습니다.");
    await loadTabData("account");
  };
  window.kpAddAddress = async function() {
    const body = {
      alias: document.getElementById("kp-new-addr-alias")?.value,
      recipientName: document.getElementById("kp-new-addr-rec")?.value,
      phone: document.getElementById("kp-new-addr-phone")?.value,
      address1: document.getElementById("kp-new-addr-addr1")?.value,
    };
    await api("/account/addresses", { method: "POST", body });
    await loadTabData("account");
  };
  window.kpSubmitRequest = async function() {
    const body = {
      category: document.getElementById("kp-req-cat")?.value,
      title: document.getElementById("kp-req-title")?.value,
      content: document.getElementById("kp-req-content")?.value,
    };
    await api("/requests", { method: "POST", body });
    await loadTabData(state.activeTab);
  };
  window.kpAnswerRequest = async function(reqId) {
    const answerContent = document.getElementById("kp-ans-" + reqId)?.value || "";
    await api("/requests/" + encodeURIComponent(reqId) + "/answer", { method: "POST", body: { answerContent } });
    await loadTabData(state.activeTab);
  };
  window.kpMarkAllNotifsRead = async function() {
    await api("/notifications/read", { method: "PATCH", body: {} });
    await loadTabData(state.activeTab);
  };
  window.kpSearchLotFiles = async function() {
    const q = document.getElementById("kp-lot-q")?.value || "";
    state.filesData = await api("/docs/files?q=" + encodeURIComponent(q));
    render();
  };
  window.kpOpenCertPrintModal = function(fileId) {
    const f = (state.filesData?.files || []).find(x => x.id === fileId);
    if (!f) return;
    openModal(\`
      <div style="border:2px solid #000;padding:1.5rem;">
        <h2 style="text-align:center;font-size:1.4rem;font-weight:900;margin-bottom:1rem;">\${esc(f.title)}</h2>
        <table class="kp-table" style="margin-bottom:1rem;">
          <tbody>
            <tr><th>문서구분</th><td>\${esc(f.doc_type)}</td><th>발행기관</th><td>DAV DAvHAvE 품질보증팀</td></tr>
            <tr><th>제품코드</th><td><strong>\${esc(f.product_code || "-")}</strong></td><th>LOT 번호</th><td><strong>\${esc(f.lot_no || "표준문서")}</strong></td></tr>
            <tr><th>시험/개정일</th><td>\${esc(f.test_date || "-")}</td><th>종합판정</th><td><strong style="color:var(--success)">\${esc(f.test_result)}</strong></td></tr>
            <tr><th>물성 측정치</th><td colspan="3">\${esc(f.spec_summary)}</td></tr>
          </tbody>
        </table>
        <p style="text-align:center;font-weight:800;margin-top:1.25rem;">위 제품은 DAvHAvE(DAV) 및 제조사 품질관리 기준에 적합함을 증명합니다.</p>
      </div>
      <div style="margin-top:1rem;display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">닫기</button>
        <button class="kp-btn" onclick="window.print()">🖨️ PDF 저장 / 인쇄</button>
      </div>
    \`);
  };
  window.kpOpenQuarterConfirmModal = function(purpose) {
    const r = state.receivablesData || {};
    openModal(\`
      <div style="border:2px solid #000;padding:1.5rem;">
        <h2 style="text-align:center;font-size:1.4rem;font-weight:900;margin-bottom:0.5rem;">채 권 채 무 확 인 서 (\${esc(purpose)})</h2>
        <p style="text-align:center;font-size:0.85rem;margin-bottom:1rem;">기준년월: \${esc(r.yearMonth || "2026-10")} | 거래처: \${esc(r.agency?.name || "데브란트")} (\${esc(r.agency?.biz_no || "")})</p>
        <table class="kp-table" style="margin-bottom:1rem;">
          <thead><tr><th>구분</th><th class="num">외상매입금</th><th class="num">어음잔액</th><th class="num">선급금</th><th class="num">미결제 채무 합계</th></tr></thead>
          <tbody>
            <tr>
              <td>당월 잔액</td>
              <td class="num">\${fmt(r.receivable?.accounts_payable)}원</td>
              <td class="num">\${fmt(r.receivable?.notes_payable)}원</td>
              <td class="num">\${fmt(r.receivable?.advance_payment)}원</td>
              <td class="num"><strong>\${fmt(r.totalPayable)}원</strong></td>
            </tr>
          </tbody>
        </table>
        <p style="font-size:0.85rem;text-align:center;margin-top:1rem;">위 금액이 귀사와 당사 간의 채권·채무 잔액과 상위 없음을 확인합니다.<br/><strong>DAV DAvHAvE 대표이사 DavE (인)</strong></p>
      </div>
      <div style="margin-top:1rem;display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">닫기</button>
        <button class="kp-btn" onclick="window.print()">🖨️ PDF 출력</button>
      </div>
    \`);
  };
  window.kpOpenSitemapModal = function() {
    openModal(\`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
        <h2 style="font-size:1.25rem;font-weight:900;">🧭 전체 메뉴 사이트맵</h2>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpCloseModal()">닫기 ✕</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem;font-size:0.88rem;">
        <div>
          <strong style="color:var(--brand)">1. 조회</strong>
          <div style="margin-top:0.4rem;display:flex;flex-direction:column;gap:0.35rem;">
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('dashboard')">• 스마트 대시보드</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('orders')">• 주문처리 현황</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('purchases')">• 매입현황</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('shipments')">• 출고/미출고 현황</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('payments')">• 카드거래/입금내역</a>
          </div>
        </div>
        <div>
          <strong style="color:var(--brand)">2. 등록 (주문발주)</strong>
          <div style="margin-top:0.4rem;display:flex;flex-direction:column;gap:0.35rem;">
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('order-new')">• 신규주문 (제품검색)</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('cart')">• 장바구니 / 보관함</a>
          </div>
        </div>
        <div>
          <strong style="color:var(--brand)">3. 발급</strong>
          <div style="margin-top:0.4rem;display:flex;flex-direction:column;gap:0.35rem;">
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('docs')">• 거래장(거래명세서) 출력</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('docs')">• 기술자료 (TDS/MSDS)</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('receivables')">• 채권채무조회서</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('docs')">• 시험성적서 (LOT조회)</a>
          </div>
        </div>
        <div>
          <strong style="color:var(--brand)">4. 정보관리 / 고객센터</strong>
          <div style="margin-top:0.4rem;display:flex;flex-direction:column;gap:0.35rem;">
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('account')">• 계정정보 / 배송지관리</a>
            <a href="javascript:void(0)" onclick="kpCloseModal();kpGoTab('support')">• 공지사항 / 시스템요청</a>
          </div>
        </div>
      </div>
    \`);
  };
  window.kpOpenRegisterModal = function() {
    openModal(\`
      <h2 style="font-size:1.2rem;font-weight:900;margin-bottom:0.85rem;">🏢 DAV 신규 대리점 파트너 등록 신청</h2>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;margin-bottom:0.6rem;">
        <input id="kp-reg-name" class="kp-input" placeholder="상호명 *" />
        <div>
          <div style="display:flex;gap:0.35rem;">
            <input id="kp-reg-biz" class="kp-input" placeholder="사업자등록번호 (10자리) *" style="flex:1;" />
            <button type="button" class="kp-btn kp-btn-outline" onclick="kpVerifyBizNoFromModal()" style="padding:0.35rem 0.65rem;font-size:0.75rem;white-space:nowrap;">국세청 조회</button>
          </div>
          <div id="kp-reg-biz-status" style="font-size:0.72rem;margin-top:0.25rem;display:none;"></div>
        </div>
        <input id="kp-reg-ceo" class="kp-input" placeholder="대표자 성명 *" />
        <input id="kp-reg-phone" class="kp-input" placeholder="대표 연락처 *" />
      </div>
      <input id="kp-reg-addr" class="kp-input" style="width:100%;margin-bottom:1rem;" placeholder="사업장 주소" />
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">취소</button>
        <button class="kp-btn" onclick="kpSubmitAgencyReg()">신청서 제출</button>
      </div>
    \`);
  };
  window.kpVerifyBizNoFromModal = async function() {
    const input = document.getElementById("kp-reg-biz");
    const statusEl = document.getElementById("kp-reg-biz-status");
    const val = (input?.value || "").trim();
    if (!val) { alert("사업자등록번호를 입력해주세요."); return; }
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.style.color = "#0284C7";
      statusEl.textContent = "⏳ 국세청 사업자등록 상태 조회 중...";
    }
    try {
      const res = await fetch("/api/lookup/nts?bizNo=" + encodeURIComponent(val));
      const json = await res.json();
      const item = json?.data?.[0];
      if (item && item.b_stt_cd === "01") {
        statusEl.style.color = "#16A34A";
        statusEl.innerHTML = "✅ <strong>" + item.b_stt + "</strong> (" + (item.tax_type || "일반과세자") + ") · " + (item.tax_office || "");
      } else if (item) {
        statusEl.style.color = "#DC2626";
        statusEl.innerHTML = "⚠️ 상태: " + (item.b_stt || "확인불가") + " (" + (item.tax_type || "") + ")";
      } else {
        statusEl.style.color = "#DC2626";
        statusEl.textContent = "❌ 사업자등록번호를 확인할 수 없습니다.";
      }
    } catch (e) {
      if (statusEl) {
        statusEl.style.color = "#DC2626";
        statusEl.textContent = "국세청 API 통신 오류가 발생했습니다.";
      }
    }
  };
  window.kpSubmitAgencyReg = async function() {
    const body = {
      name: document.getElementById("kp-reg-name")?.value,
      bizNo: document.getElementById("kp-reg-biz")?.value,
      ceoName: document.getElementById("kp-reg-ceo")?.value,
      phone: document.getElementById("kp-reg-phone")?.value,
      address: document.getElementById("kp-reg-addr")?.value,
    };
    const res = await api("/auth/register-agency", { method: "POST", body });
    window.kpCloseModal();
    alert("대리점 등록 신청이 접수되었습니다. (접수코드: " + res.code + ") 본사 심사 후 승인됩니다.");
  };
  window.kpOpenFindAccountModal = function() {
    openModal(\`
      <h2 style="font-size:1.2rem;font-weight:900;margin-bottom:0.65rem;">🔑 아이디 / 비밀번호 찾기 안내</h2>
      <p style="font-size:0.88rem;margin-bottom:1rem;">
        보안을 위해 대리점 계정 초기화는 담당 영업소 또는 DAV 본사 관리팀(useapp.davhave@gmail.com)을 통해 본인 확인 후 즉시 처리됩니다.<br/>
        <strong>데모 계정 안내:</strong> 대리점(<code>jaeekong</code> / <code>1111</code>), 본사관리자(<code>admin</code> / <code>1111</code>)
      </p>
      <div style="text-align:right;"><button class="kp-btn" onclick="kpCloseModal()">확인</button></div>
    \`);
  };
  window.kpOpenNewNoticeModal = function() {
    openModal(\`
      <h2 style="font-size:1.2rem;font-weight:900;margin-bottom:0.75rem;">📢 본사 신규 공지사항 등록</h2>
      <input id="kp-ntc-title" class="kp-input" style="width:100%;margin-bottom:0.6rem;" placeholder="공지 제목" />
      <textarea id="kp-ntc-content" class="kp-input" style="width:100%;height:100px;margin-bottom:0.6rem;" placeholder="공지 내용"></textarea>
      <label style="display:flex;align-items:center;gap:0.4rem;margin-bottom:0.85rem;">
        <input id="kp-ntc-pin" type="checkbox" checked /> 상단 고정 공지
      </label>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
        <button class="kp-btn kp-btn-outline" onclick="kpCloseModal()">취소</button>
        <button class="kp-btn" onclick="kpSubmitNewNotice()">공지 발행</button>
      </div>
    \`);
  };
  window.kpSubmitNewNotice = async function() {
    await api("/notices", {
      method: "POST",
      body: {
        title: document.getElementById("kp-ntc-title")?.value,
        content: document.getElementById("kp-ntc-content")?.value,
        isPinned: document.getElementById("kp-ntc-pin")?.checked,
      }
    });
    window.kpCloseModal();
    await loadTabData(state.activeTab);
  };

  // CSV Exports
  window.kpExportOrdersCsv = function() {
    const list = state.ordersData?.allOrders || state.ordersData?.orders || [];
    window.kpExportCsv(
      "KCT_주문처리현황",
      ["주문번호", "주문일", "납품요청일", "대리점", "상태", "품목요약", "공급가액", "부가세", "합계금액", "배송지"],
      list.map(o => [o.order_no, (o.ordered_at||"").slice(0,10), o.requested_delivery_date, o.agency_name, STATUS_LABELS[o.status]||o.status, o.item_summary, o.supply_amount, o.vat_amount, o.total_amount, o.shipping_address1])
    );
  };
  window.kpExportPurchasesCsv = function() {
    const list = state.purchasesData?.rows || [];
    window.kpExportCsv(
      "KCT_매입현황_출고확정",
      ["출고일자", "출고번호", "주문구분", "영업소", "제품코드", "제품명", "규격", "단위", "수량", "계약단가", "공급가액", "총금액(VAT)", "LOT번호"],
      list.map(r => [r.shipped_date, r.shipment_no, r.order_type, r.branch_name, r.product_code, r.product_name, r.spec_name, r.unit, r.shipped_qty, r.unit_price, r.supply_amount, r.total_amount, r.lot_no])
    );
  };
  window.kpExportReceivablesCsv = function() {
    const r = state.receivablesData?.receivable || {};
    window.kpExportCsv(
      "KCT_채권채무연령분석",
      ["년월", "외상매입금", "어음잔액", "1~30일", "31~60일", "61~90일", "91~120일", "121~150일", "151~180일", "180일초과"],
      [[r.year_month, r.accounts_payable, r.notes_payable, r.age_1_30, r.age_31_60, r.age_61_90, r.age_91_120, r.age_121_150, r.age_151_180, r.age_over_180]]
    );
  };
  window.kpExportAdminRankingCsv = function() {
    const list = state.adminDash?.agencyRanking || [];
    window.kpExportCsv(
      "KCT_본사_대리점별매출순위",
      ["대리점코드", "대리점명", "영업소", "담당영업", "당월주문액", "당월출고확정액", "전월출고액", "증감률(%)"],
      list.map(r => [r.code, r.name, r.branchName, r.salesRepName, r.octOrderAmount, r.octShipmentAmount, r.sepShipmentAmount, r.growthPct])
    );
  };

  init();
})();`;
}
