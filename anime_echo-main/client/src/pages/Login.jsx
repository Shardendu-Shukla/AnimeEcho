import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "@/features/api/authApi";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });

  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess,
    },
  ] = useRegisterUserMutation();
  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();

  const navigate = useNavigate();

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };

  const handleRegistration = async (type) => {
    const payload = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    await action(payload);
  };

  useEffect(() => {
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful.");
    }
    if (registerError) {
      toast.error(registerError.data?.message || "Signup failed.");
    }
    if (loginIsSuccess && loginData) {
      toast.success(loginData.message || "Login successful.");
      navigate("/");
    }
    if (loginError) {
      toast.error(loginError.data?.message || "Login failed.");
    }
  }, [
    registerIsSuccess,
    registerData,
    registerError,
    loginIsSuccess,
    loginData,
    loginError,
    navigate,
  ]);

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10 flex items-center justify-center">
      <Tabs defaultValue="login" className="w-[400px] bg-gray-900 p-4 rounded-lg">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger
            value="signup"
            className="bg-gray-800 text-white data-[state=active]:bg-yellow-600 data-[state=active]:text-black"
          >
            Signup
          </TabsTrigger>
          <TabsTrigger
            value="login"
            className="bg-gray-800 text-white data-[state=active]:bg-yellow-600 data-[state=active]:text-black"
          >
            Login
          </TabsTrigger>
        </TabsList>

        <TabsContent value="signup">
          <Card className="bg-gray-900 text-white border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Signup</CardTitle>
              <CardDescription className="text-gray-400">
                Create a new account and click signup when you're done.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label className="text-white" htmlFor="name">
                  Name
                </Label>
                <Input
                  name="name"
                  value={signupInput.name}
                  onChange={(e) => changeInputHandler(e, "signup")}
                  type="text"
                  placeholder="Eg. Ishan Katiyar"
                  className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label className="text-white" htmlFor="email">
                  Email
                </Label>
                <Input
                  name="email"
                  value={signupInput.email}
                  onChange={(e) => changeInputHandler(e, "signup")}
                  type="email"
                  placeholder="Eg. ishankatiyar64@gmail.com"
                  className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label className="text-white" htmlFor="password">
                  Password
                </Label>
                <Input
                  name="password"
                  value={signupInput.password}
                  onChange={(e) => changeInputHandler(e, "signup")}
                  type="password"
                  placeholder="Eg. abc"
                  className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                disabled={registerIsLoading}
                onClick={() => handleRegistration("signup")}
                className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
              >
                {registerIsLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : (
                  "Signup"
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="login">
          <Card className="bg-gray-900 text-white border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Login</CardTitle>
              <CardDescription className="text-gray-400">
                Enter your credentials to log in.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label className="text-white" htmlFor="email">
                  Email
                </Label>
                <Input
                  name="email"
                  value={loginInput.email}
                  onChange={(e) => changeInputHandler(e, "login")}
                  type="email"
                  placeholder="Eg. ishankatiyar64@gmail.com"
                  className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <Label className="text-white" htmlFor="password">
                  Password
                </Label>
                <Input
                  name="password"
                  value={loginInput.password}
                  onChange={(e) => changeInputHandler(e, "login")}
                  type="password"
                  placeholder="Eg. abc"
                  className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                disabled={loginIsLoading}
                onClick={() => handleRegistration("login")}
                className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
              >
                {loginIsLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Login;
