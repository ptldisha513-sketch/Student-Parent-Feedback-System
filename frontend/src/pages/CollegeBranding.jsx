
import React from "react";

function CollegeBranding() {
  return (
    <div className="flex flex-col items-center text-center gap-2 py-4">
      <img
        src="/spark-logo.jpeg"
        alt="SPARK College Logo"
        className="w-20 h-20 object-contain"
      />

      <h1 className="text-xl font-extrabold tracking-wide text-blue-950">
        SPARK COLLEGE
      </h1>

      <p className="text-sm font-semibold tracking-widest text-amber-600">
        LEARN • GROW • EXCEL
      </p>

      <p className="text-xs text-slate-600">
        SPARK Education Campus, College Road, Anand – 388001, Gujarat
      </p>
    </div>
  );
}

export default CollegeBranding;
