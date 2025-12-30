import { useState } from "react";
import Input from "../../common-component/input/input";
import "../sign-up/sign-up.scss";
import { onLoginService } from "../../services/login.service";

interface FormState {
  email: string;
  password: string;
}

interface ErrorState {
  email?: string;
  password?: string;
}

function Login() {
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<ErrorState>({});

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validation logic
  const validate = () => {
    const newErrors: ErrorState = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    const payload={
      email: form.email,
      password: form.password,
    }
    
    const login = await onLoginService({endpoint:"http://localhost:5000/api/auth/login",payload:payload} );

    if(login?.token){
      localStorage.setItem("token",login.token);
      window.dispatchEvent(new Event("auth-change"));
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="login-modal">
        <Input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          error={errors.email}
        />

        <Input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          error={errors.password}
        />

        <button onClick={handleSubmit} className="submit">
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Login;
