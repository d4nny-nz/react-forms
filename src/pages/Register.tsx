import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

type TSignupFormData = {
  firstName: string;
  lastName: string;
  email: string;
  state: string;
  country: string;
  password: string;
};

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  state: "",
  country: "",
  password: "",
};

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Create Navigator
  const navigate = useNavigate();

  const [formData, setFormData] = useState<TSignupFormData>(initialFormData);

  // Handle form input change
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle Form Submit
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Set loading state as true
    setSubmitting(true);

    // Console.log Form Data
    console.log(formData);

    // Reset the Form
    setTimeout(() => {
      setFormData(initialFormData);
      setSubmitting(false);

      toast.success("Account Created Successfully");
      navigate("/login");
    }, 5000);
  };

  return (
    <section className=" flex items-center justify-center h-fit min-h-screen bg-slate-950/40 bg-[url('/images/basketball-bg.jpg')] bg-cover bg-blend-multiply ">
      <form
        className=" bg-slate-50 max-w-120 p-8 rounded 2xl flex flex-col gap-2"
        onSubmit={handleSubmit}
      >
        <h2 className=" text-center text-3xl font-bold text-slate-800">
          Create an Account
        </h2>
        <p className=" text-center px-6 text-sm mb-5">
          Sign Up to get access to our premium content and join our thriving
          community.
        </p>

        <div className=" flex gap-3">
          {/* First Name Box */}
          <section className=" flex flex-col gap-2 w-full">
            <label htmlFor="firstName" className=" text-xs">
              {" "}
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="e.g. John"
              className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 p-2 rounded-none"
            />
          </section>

          {/* Last Name Box */}
          <section className=" flex flex-col gap-2 w-full">
            <label htmlFor="lastName" className=" text-xs">
              {" "}
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="e.g. Doe"
              className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 p-2 rounded-none"
            />
          </section>
        </div>

        {/* Email Box */}
        <section className=" flex flex-col gap-2 w-full">
          <label htmlFor="email" className=" text-xs">
            {" "}
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="e.g. johndoe@mail.com"
            className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 p-2 rounded-none"
          />
        </section>

        <div className=" flex gap-3">
          {/* State Box */}
          <section className=" flex flex-col gap-2 w-full">
            <label htmlFor="state" className=" text-xs">
              {" "}
              State *
            </label>
            <input
              type="text"
              name="state"
              id="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="e.g. Edo State"
              className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 p-2 rounded-none"
            />
          </section>

          {/* Country Box */}
          <section className=" flex flex-col gap-2 w-full">
            <label htmlFor="country" className=" text-xs">
              {" "}
              Country
            </label>
            <input
              type="text"
              name="country"
              id="country"
              value={formData.country}
              onChange={handleInputChange}
              placeholder="e.g. Nigeria"
              className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 p-2 rounded-none"
            />
          </section>
        </div>

        {/* Password Field */}
        <section className=" flex flex-col gap-2 w-full">
          <label htmlFor="password" className=" text-xs">
            {" "}
            Password
          </label>
          <div className=" border border-slate-400 outline-none focus:border-amber-400 focus:rounded-xl transition duration-800 rounded-none flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="e.g. ********"
              className=" w-full p-2.5 outline-0"
            />
            <div
              className=" pr-2"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword && <EyeClosed size={24} color="grey" />}
              {!showPassword && <Eye size={24} color="grey" />}
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <button
          className=" p-4 bg-amber-600 rounded-lg text-slate-50 font-medium text-xl my-3 disabled:bg-slate-500"
          disabled={submitting}
        >
          {submitting ? "Processing..." : "Signup Now"}
        </button>

        {/* Nav Element */}
        <p className=" text-center text-sm">
          Already have an account?{" "}
          <Link to={"/login"} className=" text-orange-500">
            Login
          </Link>
        </p>
      </form>
    </section>
  );
};

export default Register;
