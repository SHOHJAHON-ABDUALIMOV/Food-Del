import React from "react";
import "./AppDownload.css";
import "../../assets/frontend_assets/assets";
import { assets_images } from "../../assets/frontend_assets/assets";
const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br /> Tomato App
      </p>
      <div className="app-download-platforms">
        <img src={assets_images.play_store} alt="play store photo" />
        <img src={assets_images.app_store} alt="app store photo" />
      </div>
    </div>
  );
};

export default AppDownload;
