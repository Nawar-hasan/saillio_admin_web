import { Shell, StatCard, DataTable } from "../../components/Shell";
import { nav } from "../../lib/nav";

export default function Page() {
  return (
    <Shell title="إدارة الوكلاء" subtitle="متابعة الوكلاء واعتماداتهم وحدود الشحن." nav={nav} portalName="Admin Panel" active="/agents">
      <section className="grid"><StatCard label="الوكلاء" value="86" /><StatCard label="طلبات اعتماد" value="5" /><StatCard label="عمولات" value="8.5%" /><StatCard label="نشط" value="79" /></section>
      <DataTable headers={["الوكيل", "المدينة", "الرصيد", "الحالة"]} rows={[["Jeddah Agent", "Jeddah", "$4,500", "Active"], ["Alex Agent", "Alexandria", "$2,100", "Active"]]} />
    </Shell>
  );
}
