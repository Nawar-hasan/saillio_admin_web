import { Shell, StatCard, DataTable } from "../components/Shell";
import { nav } from "../lib/nav";

export default function Page() {
  return (
    <Shell title="لوحة تحكم الأدمن" subtitle="إدارة المنصة والمستخدمين والوكلاء والطلبات والتقارير." nav={nav} portalName="Admin Panel" active="/">
      <section className="grid"><StatCard label="إجمالي المستخدمين" value="1,248" /><StatCard label="إجمالي الوكلاء" value="86" /><StatCard label="طلبات اليوم" value="143" /><StatCard label="إيراد اليوم" value="$12,430" /></section>
      <DataTable headers={["المؤشر", "القيمة", "الحالة"]} rows={[["KYC Pending", "18", "نشط"], ["Wallet Reviews", "7", "نشط"], ["Support Tickets", "24", "نشط"]]} />
    </Shell>
  );
}
