import { useState } from "react";
import {
  Shield,
  ArrowRight,
  ArrowLeft,
  Building2,
  User,
  CheckCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Progress } from "~/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Label } from "~/components/ui/label";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Button } from "~/components/ui/button";
import { useRegister } from "~/hooks/use-register";
import { toast } from "sonner";

const industries = [
  "Technology",
  "Healthcare",
  "Finance & Banking",
  "Education",
  "Manufacturing",
  "Real Estate",
  "Co-working Space",
  "Government",
  "Retail",
  "Other",
];

const orgSizes = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];

const Register = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const navigate = useNavigate();
  // const { toast } = useToast();

  const [tenant, setTenant] = useState({
    name: "",
    industry: "",
    size: "",
    address: "",
    city: "",
    country: "",
  });

  const [user, setUser] = useState({
    email: "",
    password: "",
    full_name: "",
  });

  const progress = (step / totalSteps) * 100;

  const canProceedStep1 = tenant.name.length >= 2 && tenant.industry;
  const canProceedStep2 =
    user.full_name.trim() && user.email && user.password.length >= 6;

  const { mutate, isPending } = useRegister();

  const handleSubmit = () => {
    mutate(
      {
        tenant,
        user,
      },
      {
        onSuccess: () => {
          navigate("/dashboard");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.detail || "Registration failed");
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
          <Link to="/" className="flex items-center gap-2">
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">VisitorIQ</span>
          </Link>
          <div className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/" className="text-primary font-medium hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">
                Step {step} of {totalSteps}
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between mt-3">
              {[
                { label: "Organization", icon: Building2 },
                { label: "Owner Details", icon: User },
                { label: "Confirmation", icon: CheckCircle },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`flex items-center gap-1.5 text-xs font-medium ${
                    i + 1 <= step ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <s.icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Organization Details */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-display">
                  Organization Details
                </CardTitle>
                <CardDescription>
                  Tell us about your organization to set up your workspace.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="orgName">
                    Organization Name *{" "}
                    <span className="text-xs text-muted-foreground">
                      (2-255 chars)
                    </span>
                  </Label>
                  <Input
                    id="orgName"
                    placeholder="Acme Corp"
                    maxLength={255}
                    value={tenant.name}
                    onChange={(e) =>
                      setTenant({ ...tenant, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Industry *</Label>
                  <Select
                    value={tenant.industry}
                    onValueChange={(v) => setTenant({ ...tenant, industry: v })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((ind) => (
                        <SelectItem key={ind} value={ind}>
                          {ind}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Organization Size</Label>
                  <Select
                    value={tenant.size}
                    onValueChange={(v) => setTenant({ ...tenant, size: v })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      {orgSizes.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main Street"
                    value={tenant.address}
                    onChange={(e) =>
                      setTenant({ ...tenant, address: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      placeholder="New York"
                      value={tenant.city}
                      onChange={(e) =>
                        setTenant({ ...tenant, city: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      placeholder="United States"
                      value={tenant.country}
                      onChange={(e) =>
                        setTenant({ ...tenant, country: e.target.value })
                      }
                    />
                  </div>
                </div>
                <Button
                  className="w-full mt-2"
                  disabled={!canProceedStep1}
                  onClick={() => setStep(2)}
                >
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Owner Details */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-display">
                  Owner Details
                </CardTitle>
                <CardDescription>
                  Create the account owner who will manage this organization.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    value={user.full_name}
                    onChange={(e) =>
                      setUser({ ...user, full_name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@acmecorp.com"
                    value={user.email}
                    onChange={(e) =>
                      setUser({ ...user, email: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">
                    Password *{" "}
                    <span className="text-xs text-muted-foreground">
                      (min 6 characters)
                    </span>
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Min 6 characters"
                    value={user.password}
                    onChange={(e) =>
                      setUser({ ...user, password: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-3 mt-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button
                    className="flex-1"
                    disabled={!canProceedStep2}
                    onClick={() => setStep(3)}
                  >
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-display">
                  Review & Confirm
                </CardTitle>
                <CardDescription>
                  Please review your details before creating your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Organization
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name</span>
                      <span className="font-medium">{tenant.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Industry</span>
                      <span className="font-medium">{tenant.industry}</span>
                    </div>
                    {tenant.size && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Size</span>
                        <span className="font-medium">{tenant.size}</span>
                      </div>
                    )}
                    {tenant.city && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location</span>
                        <span className="font-medium">
                          {[tenant.city, tenant.country]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-border" />

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Account Owner
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name</span>
                      <span className="font-medium">{user.full_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-medium">{user.email}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setStep(2)}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button
                    className="flex-1"
                    disabled={isPending}
                    onClick={handleSubmit}
                  >
                    {isPending ? "Creating..." : "Create Account"}{" "}
                    <CheckCircle className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
