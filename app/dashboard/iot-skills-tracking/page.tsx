import type { Metadata } from "next"
import { IoTSkillsTrackingSystem } from "@/components/dashboard/iot-skills-tracking-system"

export const metadata: Metadata = {
  title: "IoT Skills Tracking | Ghana National Apprenticeship Program",
  description: "Real-time skills tracking using IoT sensors and wearable technology",
}

export default function IoTSkillsTrackingPage() {
  return <IoTSkillsTrackingSystem />
}
