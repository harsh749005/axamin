/**
 * OrganizationStep Component
 * Step 2: Hospital/Clinic details and role selection
 */

import { Building, MapPin, Briefcase } from "lucide-react";
import Input from "../FormInputs/Input";
import Select from "../FormInputs/Select";
import { ROLE_OPTIONS } from "../../constants/signup-constants";

const OrganizationStep = ({
  formData,
  fieldErrors,
  onInputChange,
}) => {
  return (
    <>
      <Input
        label="Hospital/Clinic Name"
        name="hospital"
        type="text"
        placeholder="City General Hospital"
        value={formData.hospital}
        onChange={onInputChange}
        error={fieldErrors.hospital}
        required
        icon={<Building className="w-5 h-5" />}
      />

      <Input
        label="Hospital Address (Optional)"
        name="hospitalAddress"
        type="text"
        placeholder="123 Medical Center Dr, City, State"
        value={formData.hospitalAddress}
        onChange={onInputChange}
        icon={<MapPin className="w-5 h-5" />}
      />

      <Select
        label="Your Role"
        name="role"
        value={formData.role}
        onChange={onInputChange}
        options={ROLE_OPTIONS}
        error={fieldErrors.role}
        required
        icon={<Briefcase className="w-5 h-5" />}
      />
    </>
  );
};

export default OrganizationStep;
