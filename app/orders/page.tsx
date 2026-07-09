import { Shell, StatCard, DataTable } from "../../components/Shell";
import { nav } from "../../lib/nav";

export default function Page() {
  return (
    <Shell title="إدارة الطلبات" subtitle="متابعة طلبات eSIM و Top-up والمحفظة." nav={nav} portalName="Admin Panel" active="/orders">
      <section className="grid"><StatCard label="طلبات اليوم" value="143" /><StatCard label="قيد الدفع" value="12" /><StatCard label="مكتمل" value="128" /><StatCard label="فشل" value="3" /></section>
      <DataTable headers={["رقم الطلب", "النوع", "القيمة", "الحالة"]} rows={[["ORD-1001", "eSIM", "$28.00", "Paid"], ["ORD-1002", "Top-up", "$10.00", "Paid"]]} />
    </Shell>
  );
}
