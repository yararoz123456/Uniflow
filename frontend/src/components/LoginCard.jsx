import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { useLogin } from "../services/apiHooks/authHook";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners"
import { UserRound } from "lucide-react"
import { roleRoutes } from "../routes/roleRotes";
export default function LoginCard() {
  // حالة لإظهار/إخفاء كلمة المرور
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({})
  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) {
      newErrors.username = "اسم المستخدم مطلوب"
    }
    if (!password) {
      newErrors.password = "كلمة المرور مطلوبة"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  const loginMutation = useLogin();
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    const usernameTrim = username.trim()
    const passwordTrim = password.trim()
    loginMutation.mutate(
      {
        username: usernameTrim,
        password: passwordTrim,
      },
      {
        onSuccess: (data) =>{
          const role=data.data.role;
          const redirectTo=roleRoutes[role]
          if(!redirectTo){
            return;
          }
          navigate(redirectTo || "/unauthorized",{replace:true})
        } 
      }
    );
  };
  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* الشريط العلوي الأزرق */}
      <div className="bg-gradient-to-l from-blue-900 to-blue-950 p-4 text-center">
        <h1 className="text-white text-2xl font-bold tracking-wide">UniFlow</h1>
      </div>

      <div className="p-8">
        {/* الشعار (قبعة التخرج) */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-4 border-blue-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-900"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              />
            </svg>
          </div>
        </div>

        {/* العنوان */}
        <h2 className="text-center text-xl font-bold text-blue-900 mb-6">
          تسجيل الدخول للبوابة
        </h2>

        {/* النموذج */}
        <form dir="rtl" onSubmit={handleSubmit}>
          {/* حقل اسم المستخدم (بدون أيقونة) */}
          <Input
            id="username"
            label="اسم المستخدم"
            placeholder="أدخل أسم المستخدم "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            actionButton={<UserRound />}
          />
          <div className="min-h-2">
            {errors ? <p className="text-red-400 text-sm text-right mb-1">{errors.username}</p> : ""}
          </div>
          {/* حقل كلمة المرور (مع زر العين) */}
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="كلمة المرور"
            dir="ltr"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            actionButton={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-blue-700 hover:text-blue-900 text-sm font-bold flex items-center gap-1 px-2 py-1  bg-blue-100 rounded-md transition-colors"
              >
                {/* أيقونة العين (تتغير حسب الحالة) */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor "
                >
                  {showPassword ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  )}
                </svg>
              </button>
            }
          />
          <div className="min-h-5 mb-1">
            {errors ? <p className="text-red-400 text-sm text-right mb-1">{errors.password}</p> : ""}
          </div>

          {/* رابط نسيت كلمة المرور */}
          <div className="flex justify-start mb-6">
            <a href="#" className="text-sm text-blue-700 hover:underline">
              نسيت كلمة المرور؟
            </a>
          </div>

          {/* زر الدخول */}
          <Button
            type="submit"
            text={
              loginMutation.isPending ?
                <ClipLoader size={20} color="#ffffff" />
                : "تسجيل الدخول"
            }
          />
        </form>
        {loginMutation.isError && (
          <>
            <p className="text-red-600 text-sm text-center mt-4">
              {loginMutation.error.response?.data?.message ||
                "خطأ في أسم المستخدم أو كلمة المرور"}
            </p>
          </>

        )}

        {loginMutation.isSuccess && (
          <p className="text-green-600 text-sm text-center mt-4">
            تم تسجيل الدخول بنجاح!
          </p>
        )}
      </div>
    </div>
  );
}
