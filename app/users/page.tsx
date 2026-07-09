import { Shell, StatCard, DataTable } from "../../components/Shell";
import { nav } from "../../lib/nav";

export default function Page() {
  return (
    <Shell title="إدارة المستخدمين" subtitle="عرض وتصفية حسابات المستخدمين وتفعيلها أو إيقافها." nav={nav} portalName="Admin Panel" active="/users">
      <section className="grid"><StatCard label="المستخدمون" value="1,248" /><StatCard label="مفعل" value="1,190" /><StatCard label="موقوف" value="58" /><StatCard label="جدد اليوم" value="34" /></section>
      <DataTable headers={["الاسم", "البريد", "الرصيد", "الحالة"]} rows={[["Ahmed Maritime", "user@test.com", "$235.00", "Active"], ["Sara Deck", "sara@test.com", "$90.00", "Active"]]} />
    </Shell>
  );
}
