import { createBrowserRouter } from "react-router-dom";
import MyImagesComp from "../component/MyImagesComp";
import CssComp from "../component/CssComp";
import SliderComp from "../component/SliderComp";
import ConditionRenComp from "../component/ConditionRenComp";
import PageNotFoundComp from "../layout/PageNotFoundComp";
import AllHooksComp from "../ReactHooks/AllHooksComp";
import UseStateComp from "../ReactHooks/UseStateComp";
import UseEffectComp from "../ReactHooks/UseEffectComp";
import DashboardComp from "../layout/DashboardComp";
import VirtualDOMComp from "../component/VirtualDOMComp";
import FormValComp from "../component/FormValComp";

const router = createBrowserRouter([
  {
    path: "dashboard",element: <DashboardComp />,
    children: [
      //2.default routing
      { path: "", element: <SliderComp /> },
      //1.naming routing
      { path: "myimages", element: <MyImagesComp /> },
      { path: "mycss", element: <CssComp /> },
      {path:"virtualdom",element:<VirtualDOMComp/>},
      {path:"formval",element:<FormValComp/>},
      // 3.parameterize routing
      { path: "condren/:id", element: <ConditionRenComp /> },
      // 4.child routing
      {
        path: "hooks",
        element: <AllHooksComp />,
        children: [
          { path: "usestate", element: <UseStateComp /> },
          { path: "useeffect", element: <UseEffectComp /> },
        ],
      },
    ],
  },

  // 5.wild card routing
  { path: "*", element: <PageNotFoundComp /> },
]);

export default router;
