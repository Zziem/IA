"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QrCode } from "lucide-react"
import {
  Shield,
  Award,
  Verified,
  Download,
  Share2,
  Eye,
  Lock,
  Globe,
  CheckCircle,
  AlertCircle,
  Clock,
  Hash,
  Key,
  Database,
  Link,
  Fingerprint,
  BadgeIcon as Certificate,
} from "lucide-react"

// Blockchain credential data structures
interface BlockchainCredential {
  id: string
  title: string
  issuer: string
  recipient: string
  issueDate: string
  expiryDate?: string
  blockchainHash: string
  transactionId: string
  credentialType: "certificate" | "badge" | "diploma" | "license"
  skills: string[]
  verificationStatus: "verified" | "pending" | "expired" | "revoked"
  metadata: {
    courseDuration: string
    grade?: string
    instructorSignature: string
    institutionSeal: string
  }
  blockchainNetwork: "ethereum" | "polygon" | "binance" | "cardano"
  ipfsHash: string
  smartContractAddress: string
}

interface VerificationRecord {
  timestamp: string
  verifier: string
  status: "success" | "failed"
  details: string
}

// Sample blockchain credentials
const sampleCredentials: BlockchainCredential[] = [
  {
    id: "cred-001",
    title: "Advanced Web Development Certificate",
    issuer: "Ghana Institute of Technology",
    recipient: "John Doe",
    issueDate: "2024-03-15",
    expiryDate: "2027-03-15",
    blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
    transactionId: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    credentialType: "certificate",
    skills: ["React", "Node.js", "MongoDB", "GraphQL", "TypeScript"],
    verificationStatus: "verified",
    metadata: {
      courseDuration: "6 months",
      grade: "A",
      instructorSignature: "Dr. Kwame Asante",
      institutionSeal: "GIT-2024-SEAL",
    },
    blockchainNetwork: "polygon",
    ipfsHash: "QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG",
    smartContractAddress: "0x742d35Cc6634C0532925a3b8D4C0C8b3C2e1e1e1",
  },
  {
    id: "cred-002",
    title: "Digital Marketing Specialist Badge",
    issuer: "Accra Digital Academy",
    recipient: "John Doe",
    issueDate: "2024-01-20",
    blockchainHash: "0x9f8e7d6c5b4a39281726354849576869584756849",
    transactionId: "0x9876543210abcdef9876543210abcdef9876543210abcdef9876543210abcdef",
    credentialType: "badge",
    skills: ["SEO", "Social Media Marketing", "Google Analytics", "Content Strategy"],
    verificationStatus: "verified",
    metadata: {
      courseDuration: "3 months",
      grade: "B+",
      instructorSignature: "Ms. Akosua Mensah",
      institutionSeal: "ADA-2024-BADGE",
    },
    blockchainNetwork: "ethereum",
    ipfsHash: "QmPK1s3pNYLi9ERiq3BDxKa4XosgWwFRQUydHUtz4YgpqB",
    smartContractAddress: "0x123456789abcdef123456789abcdef123456789a",
  },
  {
    id: "cred-003",
    title: "Sustainable Agriculture Innovation License",
    issuer: "Ministry of Agriculture - Ghana",
    recipient: "John Doe",
    issueDate: "2024-05-10",
    expiryDate: "2026-05-10",
    blockchainHash: "0x5a4b3c2d1e0f9876543210abcdef9876543210ab",
    transactionId: "0x1111222233334444555566667777888899990000aaaabbbbccccddddeeeeffff",
    credentialType: "license",
    skills: ["Precision Agriculture", "IoT Sensors", "Data Analytics", "Sustainable Practices"],
    verificationStatus: "verified",
    metadata: {
      courseDuration: "12 months",
      grade: "Distinction",
      instructorSignature: "Prof. Emmanuel Darko",
      institutionSeal: "MOA-GH-2024-LIC",
    },
    blockchainNetwork: "cardano",
    ipfsHash: "QmNLei78zWmzUdbeRB3CiUfAizWUrbeeZh5K1rhAQKCh51",
    smartContractAddress: "0xabcdef123456789abcdef123456789abcdef1234",
  },
]

const verificationHistory: VerificationRecord[] = [
  {
    timestamp: "2024-05-28T10:30:00Z",
    verifier: "Ghana Tech Solutions Ltd.",
    status: "success",
    details: "Credential verified for employment application",
  },
  {
    timestamp: "2024-05-25T14:15:00Z",
    verifier: "University of Ghana",
    status: "success",
    details: "Credential verified for advanced program admission",
  },
  {
    timestamp: "2024-05-20T09:45:00Z",
    verifier: "Ministry of Education",
    status: "success",
    details: "Credential verified for national skills database",
  },
]

export function BlockchainCredentialsSystem() {
  const [selectedCredential, setSelectedCredential] = useState<BlockchainCredential | null>(null)
  const [verificationCode, setVerificationCode] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationResult, setVerificationResult] = useState<"success" | "failed" | null>(null)

  const handleVerifyCredential = async () => {
    setIsVerifying(true)
    // Simulate blockchain verification
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setVerificationResult("success")
    setIsVerifying(false)
  }

  const generateQRCode = (credential: BlockchainCredential) => {
    // In a real implementation, this would generate a QR code with verification URL
    return `https://verify.apprenticeship.gov.gh/${credential.blockchainHash}`
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            Blockchain Credentials
          </h1>
          <p className="text-muted-foreground">
            Secure, verifiable digital credentials powered by blockchain technology
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export Wallet
          </Button>
          <Button className="flex items-center gap-2">
            <Certificate className="h-4 w-4" />
            Issue Credential
          </Button>
        </div>
      </div>

      <Tabs defaultValue="my-credentials" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="my-credentials">My Credentials</TabsTrigger>
          <TabsTrigger value="verify">Verify Credential</TabsTrigger>
          <TabsTrigger value="blockchain-info">Blockchain Info</TabsTrigger>
          <TabsTrigger value="verification-history">Verification History</TabsTrigger>
        </TabsList>

        <TabsContent value="my-credentials" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sampleCredentials.map((credential) => (
              <Card key={credential.id} className="relative overflow-hidden">
                <div className="absolute top-2 right-2">
                  <Badge
                    variant={
                      credential.verificationStatus === "verified"
                        ? "default"
                        : credential.verificationStatus === "pending"
                          ? "secondary"
                          : credential.verificationStatus === "expired"
                            ? "outline"
                            : "destructive"
                    }
                    className="flex items-center gap-1"
                  >
                    {credential.verificationStatus === "verified" && <CheckCircle className="h-3 w-3" />}
                    {credential.verificationStatus === "pending" && <Clock className="h-3 w-3" />}
                    {credential.verificationStatus === "expired" && <AlertCircle className="h-3 w-3" />}
                    {credential.verificationStatus === "revoked" && <AlertCircle className="h-3 w-3" />}
                    {credential.verificationStatus}
                  </Badge>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    {credential.credentialType === "certificate" && <Award className="h-5 w-5 text-blue-500" />}
                    {credential.credentialType === "badge" && <Shield className="h-5 w-5 text-green-500" />}
                    {credential.credentialType === "diploma" && <Certificate className="h-5 w-5 text-purple-500" />}
                    {credential.credentialType === "license" && <Verified className="h-5 w-5 text-orange-500" />}
                    <Badge variant="outline" className="text-xs">
                      {credential.credentialType}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">{credential.title}</CardTitle>
                  <CardDescription>{credential.issuer}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="text-muted-foreground">
                      Issued: {new Date(credential.issueDate).toLocaleDateString()}
                    </div>
                    {credential.expiryDate && (
                      <div className="text-muted-foreground">
                        Expires: {new Date(credential.expiryDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {credential.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {credential.skills.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{credential.skills.length - 3} more
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Database className="h-3 w-3" />
                    <span className="capitalize">{credential.blockchainNetwork}</span>
                    <div className="flex items-center gap-1">
                      <Hash className="h-3 w-3" />
                      <span className="font-mono">{credential.blockchainHash.slice(0, 8)}...</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => setSelectedCredential(credential)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                    <Button size="sm" variant="outline">
                      <QrCode className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedCredential && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Certificate className="h-5 w-5" />
                  Credential Details
                </CardTitle>
                <CardDescription>Complete blockchain credential information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Title</Label>
                      <div className="text-sm">{selectedCredential.title}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Issuer</Label>
                      <div className="text-sm">{selectedCredential.issuer}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Recipient</Label>
                      <div className="text-sm">{selectedCredential.recipient}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Issue Date</Label>
                      <div className="text-sm">{new Date(selectedCredential.issueDate).toLocaleDateString()}</div>
                    </div>
                    {selectedCredential.expiryDate && (
                      <div>
                        <Label className="text-sm font-medium">Expiry Date</Label>
                        <div className="text-sm">{new Date(selectedCredential.expiryDate).toLocaleDateString()}</div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Blockchain Network</Label>
                      <div className="text-sm capitalize">{selectedCredential.blockchainNetwork}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Blockchain Hash</Label>
                      <div className="text-sm font-mono break-all">{selectedCredential.blockchainHash}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Transaction ID</Label>
                      <div className="text-sm font-mono break-all">{selectedCredential.transactionId}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">IPFS Hash</Label>
                      <div className="text-sm font-mono break-all">{selectedCredential.ipfsHash}</div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Smart Contract</Label>
                      <div className="text-sm font-mono break-all">{selectedCredential.smartContractAddress}</div>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Skills Certified</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedCredential.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Certificate
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <Globe className="h-4 w-4" />
                    View on Blockchain
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                    <QrCode className="h-4 w-4" />
                    Generate QR Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="verify" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Verified className="h-5 w-5" />
                Verify Blockchain Credential
              </CardTitle>
              <CardDescription>
                Enter a blockchain hash or verification code to verify the authenticity of a credential
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verification-code">Blockchain Hash or Verification Code</Label>
                <Input
                  id="verification-code"
                  placeholder="0x1a2b3c4d5e6f7890abcdef1234567890abcdef12"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                />
              </div>
              <Button onClick={handleVerifyCredential} disabled={isVerifying || !verificationCode} className="w-full">
                {isVerifying ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Verifying on Blockchain...
                  </>
                ) : (
                  <>
                    <Shield className="h-4 w-4 mr-2" />
                    Verify Credential
                  </>
                )}
              </Button>

              {verificationResult === "success" && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Credential Verified Successfully</span>
                  </div>
                  <div className="mt-2 text-sm text-green-700">
                    This credential is authentic and has been verified on the blockchain. All details match the original
                    issuance.
                  </div>
                  <div className="mt-3 space-y-2 text-sm">
                    <div>
                      <strong>Title:</strong> Advanced Web Development Certificate
                    </div>
                    <div>
                      <strong>Issuer:</strong> Ghana Institute of Technology
                    </div>
                    <div>
                      <strong>Recipient:</strong> John Doe
                    </div>
                    <div>
                      <strong>Issue Date:</strong> March 15, 2024
                    </div>
                    <div>
                      <strong>Status:</strong> Valid and Active
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blockchain-info" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Blockchain Networks
                </CardTitle>
                <CardDescription>Supported blockchain networks for credential storage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Ethereum</div>
                      <div className="text-sm text-muted-foreground">Primary network for high-value credentials</div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Polygon</div>
                      <div className="text-sm text-muted-foreground">Low-cost network for frequent issuance</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Cardano</div>
                      <div className="text-sm text-muted-foreground">
                        Sustainable blockchain for government credentials
                      </div>
                    </div>
                    <Badge className="bg-purple-100 text-purple-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Binance Smart Chain</div>
                      <div className="text-sm text-muted-foreground">Fast and efficient for bulk operations</div>
                    </div>
                    <Badge variant="outline">Coming Soon</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Security Features
                </CardTitle>
                <CardDescription>Advanced security measures protecting your credentials</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Fingerprint className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="font-medium">Cryptographic Signatures</div>
                      <div className="text-sm text-muted-foreground">Digital signatures ensure authenticity</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Hash className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">Immutable Records</div>
                      <div className="text-sm text-muted-foreground">Blockchain ensures tamper-proof storage</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Key className="h-5 w-5 text-purple-500" />
                    <div>
                      <div className="font-medium">Private Key Control</div>
                      <div className="text-sm text-muted-foreground">You control access to your credentials</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link className="h-5 w-5 text-orange-500" />
                    <div>
                      <div className="font-medium">IPFS Storage</div>
                      <div className="text-sm text-muted-foreground">Decentralized file storage for metadata</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>How Blockchain Credentials Work</CardTitle>
              <CardDescription>Understanding the technology behind secure digital credentials</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center p-4 border rounded-lg">
                  <Certificate className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <div className="font-medium">1. Credential Issued</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Institution creates and digitally signs credential
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Database className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <div className="font-medium">2. Blockchain Storage</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Credential hash stored immutably on blockchain
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <div className="font-medium">3. Verification</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Anyone can verify authenticity using blockchain
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Globe className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                  <div className="font-medium">4. Global Access</div>
                  <div className="text-sm text-muted-foreground mt-1">Credentials recognized worldwide instantly</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification-history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Verification History
              </CardTitle>
              <CardDescription>Track who has verified your credentials and when</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {verificationHistory.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium">{record.verifier}</div>
                        <div className="text-sm text-muted-foreground">{record.details}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{new Date(record.timestamp).toLocaleDateString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(record.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
