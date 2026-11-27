import {Link} from 'react-router-dom'

const Register = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md rounded-lg border border-border bg-white p-8">
        <h1 className="text-2xl font-bold text-primary">Create an Account</h1>
        <p className="mt-2 text-sm text-text-muted">Register to get started with Qevora.</p>

        <form className="mt-5 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-text-main">Full Name</label>
            <input id="name" type="text"  placeholder="Enter your full name" className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"/>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-main">Email Address</label>
            <input type="email" id="email" placeholder="Enter your email" className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-text-main">Password</label>
            <input type="password" id="password" placeholder="Create a Password" className="w-full rounded-md border border-border px-4 py-3 outline-none focus:border-primary"/>
          </div>

          <button type="submit" className="w-full rounded-md bg-primary py-3 font-medium text-white hover:bg-primary/90">Create Account</button>
        </form>
        
        <p className='mt-6 text-center text-sm text-text-muted'>Already have an account?{" "}
            <Link to="/login" className='font-semibold text-primary hover:underline'>Login</Link>
        </p>
      
      </div>
    </main>
  );
};

export default Register;
