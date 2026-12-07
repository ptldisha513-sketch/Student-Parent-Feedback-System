import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://spark-college-backend.onrender.com/api";

const defaultProfile = {
  collegeName: "",
  logoUrl: "/spark-logo.jpeg",
  address: "",
  pincode: "",
  email: "",
  contactNumber: "",
  website: "",
  tagline: "LEARN • GROW • EXCEL",
};

function CollegeBranding() {
  const [profile, setProfile] = useState(defaultProfile);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/accounts/college-profile/`,
          { withCredentials: true }
        );

        const data = response.data.profile || response.data;

        if (mounted) {
          setProfile({
            ...defaultProfile,
            ...data,
            collegeName: data.collegeName?.trim() || "College",
            logoUrl: data.logoUrl || defaultProfile.logoUrl,
            tagline: data.tagline || defaultProfile.tagline,
          });
        }
      } catch (error) {
        console.error(
          "College profile loading failed:",
          error.response?.data || error.message
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="flex flex-col items-center text-center gap-2 py-4">
      <img
        src={profile.logoUrl}
        alt="College Logo"
        onError={(event) => {
          event.currentTarget.src = "/spark-logo.jpeg";
        }}
        className="w-20 h-20 object-contain"
      />

      {loading ? (
        <p className="text-sm text-slate-500">
          Loading college details...
        </p>
      ) : (
        <>
          <h1 className="text-xl font-extrabold tracking-wide text-blue-950">
            {profile.collegeName || "College"}
          </h1>

          <p className="text-sm font-semibold tracking-widest text-amber-600">
            {profile.tagline}
          </p>

          {profile.address && (
            <p className="text-xs text-slate-600">
              {profile.address}
              {profile.pincode ? ` – ${profile.pincode}` : ""}
            </p>
          )}

          {profile.email && (
            <p className="text-xs text-slate-600">
              Email: {profile.email}
            </p>
          )}

          {profile.contactNumber && (
            <p className="text-xs text-slate-600">
              Contact: {profile.contactNumber}
            </p>
          )}

          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-700 underline"
            >
              {profile.website}
            </a>
          )}
        </>
      )}
    </div>
  );
}

export default CollegeBranding;