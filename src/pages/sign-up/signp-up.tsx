import { useState } from "react";
import Input from "../../common-component/input/input";
import "./sign-up.scss";
import { onSignUpService } from "../../services/login.service";

interface FormState {
  name: string;
  email: string;
  // username: string;
  password: string;
  confirmPassword: string;
}

interface ErrorState {
  name?: string;
  email?: string;
  // username?: string;
  password?: string;
  confirmPassword?: string;
}

function SignUp() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
   
    password: "",
    confirmPassword: "",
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

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    // if (!form.username.trim()) newErrors.username = "Username is required";

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const payload ={
      email: form.email,
      password: form.password,
      name:form.name
    }
    const user = await onSignUpService({endpoint:"http://localhost:5000/api/auth/signup",payload:payload} )

    if(user?.token){
      localStorage.setItem("token",user.token);
      window.dispatchEvent(new Event("auth-change"));
      
    }

  };

  return (
    <div className="signup-wrapper">
      <div className="signup-modal">
        <Input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your name"
          error={errors.name}
        />

        <Input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          error={errors.email}
        />

        {/* <Input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Enter your username"
          error={errors.username}
        /> */}

        <Input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          error={errors.password}
        />

        <Input
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
          error={errors.confirmPassword}
        />

        <button onClick={handleSubmit} className="submit">Create Account</button>
      </div>
    </div>
  );
}

export default SignUp;
