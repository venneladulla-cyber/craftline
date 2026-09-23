import SimpleHeader from "@/components/SimpleHeader";
import { recentOrders } from "@/lib/data";

export const metadata = { title: "Artisan Dashboard — Craftline" };

const navSections = ["Overview", "Products", "Orders", "Craft page content", "Payouts", "Profile settings"];
const salesBars = [40, 65, 35, 80, 55, 70, 90];

export default function DashboardPage() {
  return (
    <div className="page-frame">
      <SimpleHeader rightLabel="Knot & Thread — Seller View" />

      <div className="dash-wrap">
        <div className="dash-nav">
          {navSections.map((s, i) => (
            <div key={s} className={i === 0 ? "active" : ""}>
              {s}
            </div>
          ))}
        </div>
        <div className="dash-main" style={{ padding: 0 }}>
          <div className="kpi-row">
            <div className="kpi">
              <div className="num">₹42,300</div>
              <div className="lbl">Revenue (30 days)</div>
            </div>
            <div className="kpi">
              <div className="num">58</div>
              <div className="lbl">Orders (30 days)</div>
            </div>
            <div className="kpi">
              <div className="num">4</div>
              <div className="lbl">Low stock items</div>
            </div>
            <div className="kpi">
              <div className="num">₹2,115</div>
              <div className="lbl">Contributed to cause</div>
            </div>
          </div>

          <div className="section-h">
            <h2>Sales over time</h2>
          </div>
          <div className="chart-box">
            {salesBars.map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }} />
            ))}
          </div>

          <div className="section-h">
            <h2>Recent orders</h2>
          </div>
          <div className="table-box">
            <div className="table-row head">
              <div>Order</div>
              <div>Customer</div>
              <div>Total</div>
              <div>Status</div>
            </div>
            {recentOrders.map((order) => (
              <div key={order.id} className="table-row">
                <div>{order.id}</div>
                <div>{order.customer}</div>
                <div>₹{order.total.toLocaleString("en-IN")}</div>
                <div>{order.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
