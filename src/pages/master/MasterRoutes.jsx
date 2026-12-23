import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./_auth";
import MasterLayout, { RequireMaster } from "./MasterLayout";
import MasterLogin from "./MasterLogin";
import MasterRegister from "./MasterRegister";
import MasterForgotPassword from "./MasterForgotPassword";
import MasterResetPassword from "./MasterResetPassword";
import MasterDashboard from "./MasterDashboard";
import MasterVacancies from "./MasterVacancies";
import MasterVacancyForm from "./MasterVacancyForm";
import MasterApplications from "./MasterApplications";
import MasterApplicationDetails from "./MasterApplicationDetails";
import MasterBlogs from "./MasterBlogs";
import MasterBlogForm from "./MasterBlogForm";

// Mount once in the existing Router using <Route path="/master/*" element={<MasterRoutes />} />.
export default function MasterRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<MasterLogin />} />
        <Route path="forgot-password" element={<MasterForgotPassword />} />
        <Route path="reset-password" element={<MasterResetPassword />} />
        <Route element={<RequireMaster />}>
          <Route element={<MasterLayout />}>
            <Route index element={<MasterDashboard />} />
            <Route path="register" element={<MasterRegister />} />
            <Route path="jobs" element={<MasterVacancies />} />
            <Route path="jobs/new" element={<MasterVacancyForm />} />
            <Route path="jobs/:id/edit" element={<MasterVacancyForm />} />
            <Route path="applications" element={<MasterApplications />} />
            <Route
              path="applications/:id"
              element={<MasterApplicationDetails />}
            />
            <Route path="blogs" element={<MasterBlogs />} />
            <Route path="blogs/new" element={<MasterBlogForm />} />
            <Route path="blogs/:id/edit" element={<MasterBlogForm />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/master" replace />} />
      </Routes>
    </AuthProvider>
  );
}
