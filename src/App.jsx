import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import CheckoutPage from "./components/Checkout";
import Landing_page from "./landing_page";
// import CheckoutPage from './Components/Checkout'
// import SuccessPage from './Components/SuccessPage'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsAndConditions from './components/TermsAndConditions'
import ReturnPolicy from './components/ReturnPolicy'
import ShippingPolicy from './components/ShippingPolicy'
import CookiePolicy from './components/CookiePolicy'
import PaymentPolicy from './components/PaymentPolicy'
// import RecentPurchasePopup from "./components/PurchaseData";
// import PurchaseData from './components/PurchaseData'
import FixedFooter from './components/Fixedfooter'
import RecentPurchasePopup from "./components/RecentPurchasePopup";
import CenterOfferPopup from "./components/CenterOffPopup";
import NotFound from "./components/NotFound";

import SuccessPage from "./components/SuccessPage";
// import RecentPurchasePopup from "./components/PurchaeData";
// import WhatisAboutSection from "./components/WhatisAboutSection";
// import BeyondTheBOok from "./components/BeyondTheBOok";
const App = () => {
  return (
      <Routes>
        {/* Default route */}
        <Route path="*" element={<NotFound />} />

        <Route path="/books/tlceo" element={ 
          <div className="overflow-x-hidden scroll-smooth">
          <Landing_page />
          <FixedFooter />
          {/* <PurchaseData /> */}
{/* <PurchaseData /> */}
<RecentPurchasePopup />
<CenterOfferPopup />  
          {/* <WhatisAboutSection /> */}
          {/* <BeyondTheBOok /> */}
          </div>
          } />
       <Route path='/books/tlceo/checkout' element={<CheckoutPage/>}/>
    <Route path='/success' element={<SuccessPage/>}/>
    <Route path='/books/tlceo/privacy-policy' element={<PrivacyPolicy/>}/>
    <Route path='/books/tlceo/terms' element={<TermsAndConditions/>}/>
    <Route path='/books/tlceo/return-policy' element={<ReturnPolicy/>}/>
    <Route path='/books/tlceo/shipping-policy' element={<ShippingPolicy/>}/>
        <Route path='/books/tlceo/cookie-policy' element={<CookiePolicy/>}/>
                 <Route path='/books/tlceo/payment-policy' element={<PaymentPolicy/>}/>


      </Routes>
  );
};

export default App;
