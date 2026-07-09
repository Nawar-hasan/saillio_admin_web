import { Shell, StatCard, DataTable } from "../../components/Shell";
import { nav } from "../../lib/nav";

export default function Page() {
  return (
    <Shell title="التقارير" subtitle="تقارير تشغيلية ومالية للمنصة." nav={nav} portalName="Admin Panel" active="/reports">
      <section className="grid"><StatCard label="إيراد الشهر" value="$92,800" /><StatCard label="مبيعات eSIM" value="3,420" /><StatCard label="Top-up" value="8,920" /><StatCard label="نمو" value="18%" /></section>
      <DataTable headers={["التقرير", "الفترة", "آخر تحديث", "الحالة"]} rows={[["Revenue", "Monthly", "Today", "Ready"], ["Agents", "Weekly", "Today", "Ready"]]} />
    </Shell>
  );
}
