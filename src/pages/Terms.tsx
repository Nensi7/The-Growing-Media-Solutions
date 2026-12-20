import { Scale } from "lucide-react"
import Legal from "../components/Legal"
import { terms } from "../data/legal"
export default function Terms() {
  return <Legal current="/terms" title="Terms of Service" badge="Terms" Icon={Scale} intro="Please read these terms carefully before using our services." doc={terms} />
}