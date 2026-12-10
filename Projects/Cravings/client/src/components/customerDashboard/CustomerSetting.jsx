import React from "react";
import Information from "./settings/customeInformation/index";
import AddressBook from "./settings/coreDetails/index";

const CustomerSetting = () => {
  return (
    <>
      <div className="h-full flex flex-col">
        <div className="h-full rounded-lg bg-(--color-base-200) p-2 overflow-y-auto space-y-2">
          <Information />
          <AddressBook />
        </div>
      </div>
    </>
  );
};

export default CustomerSetting;