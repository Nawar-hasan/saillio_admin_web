import { Shell } from "../../components/Shell";
import { nav } from "../../lib/nav";

export default function LoginPage() {
  return (
    <Shell title="تسجيل الدخول" subtitle="تسجيل دخول مستقل خاص بـ Admin Panel." nav={nav} portalName="Admin Panel" active="/login">
      <div className="card">
        <form className="form">
          <input className="input" placeholder="البريد الإلكتروني" type="email" />
          <input className="input" placeholder="كلمة المرور" type="password" />
          <button className="primary" type="button">دخول</button>
        </form>
      </div>
    </Shell>
  );
}
