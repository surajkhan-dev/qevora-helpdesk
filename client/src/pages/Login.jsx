import { Link } from "react-router-dom";

const Login = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md rounded-lg border border-border bg-white p-8">
        <h1 className="text-2xl font-bold text-primary">Login to Qevora</h1>
        <p className="mt-2 text-sm text-text-muted">
          {" "}
          Enter your account details to continue.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              {" "}
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-text-main"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-primary py-3 font-medium text-white hover:bg-primary/90"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-text-muted">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-primary hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
