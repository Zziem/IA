import type { Metadata } from "next"
import { BlockchainCredentialsSystem } from "@/components/dashboard/blockchain-credentials-system"

export const metadata: Metadata = {
  title: "Blockchain Credentials | Ghana National Apprenticeship Program",
  description: "Secure, verifiable digital credentials powered by blockchain technology",
}

export default function BlockchainCredentialsPage() {
  return <BlockchainCredentialsSystem />
}
