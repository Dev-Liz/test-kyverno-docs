import { Shield, Code, Zap, Globe, Box, ChartColumn, Terminal } from "lucide-react";
import { TestTube, GitBranch, Lock, CircleCheckBig, Github, Book} from "lucide-react";

export const versions = [
  {label: "v1alpha1", href: "#"},
  {label: "v1.15", href: "#"},
  {label: "v1.14", href: "#"}
]

export const navItems = [
  { label: "Why Kyverno", href: "#" },
  { label: "Features", href: "#" },
  { label: "Policies", href: "#" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "#" },
  { label: "Community", href: "#" },
];

export const heroTags = [
  {
    title: "Kubernates Native",
    icon: Shield
  },
  {
    title: "Flexible",
    icon: Code
  },
  {
    title: "Enhanced Performance",
    icon: Zap
  }
];

export const whyKyvernoCards = [
  {
    icon: Code,
    title: "Kubernates Native",
    description1: "Uses YAML & CEL, languages familiar to K8s users",
    description2: "Write & apply policies as CRDs"
  },
  {
    icon: Zap,
    title: "Easy to Adopt",
    description1: "Quick and easy to get started with",
    description2: "Designed for K8s"
  },
  {
    icon: Shield,
    title: "Flexible & Powerful",
    description1: "Wide range of use cases",
    description2: "Fits naturally into existing workflows"
  },
  {
    icon: Globe,
    title: "Trusted & Proven",
    description1: "CNCF incubating project",
    description2: "Widely adopted & used in Production by orgs of all sizes"
  },

];

export const kyvernoVsOthers = [
  {
    feature: "Policy Language",
    kyverno: "Supports YAML & CEL-based policies (languages familiar to K8s users)",
    opa: "Rego (new DSL to learn)"
  },
  {
    feature: "Ease of Adoption",
    kyverno: "Intuitive, no extra learning curve",
    opa: "Steeper learning curve due to Rego"
  },
  {
    feature: "Policy Types",
    kyverno: "Validate, Mutate, Generate, Verify, Delete",
    opa: "Validate"
  },
];

export const Features = [
  {
    icon: Box,
    title: "Kubernetes Native",
    details: "Extends and completes Kubernetes policy types for comprehensive platform engineering capabilities."
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    details: "Executes Kubernetes-style policies on any JSON payload using CLI or SDK for universal compatibility."
  },
  {
    icon: ChartColumn,
    title: "Integrated Reporting",
    details: "OpenReports compatible producers, routers, and dashboards for comprehensive policy compliance visibility."
  },
  {
    icon: Shield,
    title: "Exception Management",
    details: "Timebound and fine-grained exception management decoupled from policies for flexible governance."
  },
  {
    icon: Terminal,
    title: "Shift-Left Integration",
    details: "CLI for seamless integrations into CI/CD and Infrastructure as Code (Terraform, etc.) pipelines."
  },
  {
    icon: TestTube,
    title: "Policy Testing",
    details: "Comprehensive tooling for declarative unit tests and end-to-end behavioral policy validation."
  },
  {
    icon: Zap,
    title: "CEL Performance",
    details: "Enhanced performance with Common Expression Language for faster policy evaluation and execution."
  },
  {
    icon: GitBranch,
    title: "Version Control",
    details: "Full version control integration with GitOps workflows for policy lifecycle management."
  },
  {
    icon: Lock,
    title: "Security Policies",
    details: "Comprehensive security policy templates and best practices for zero-trust architectures."
  }
];

export const celPolicies = [
 {
  icon: CircleCheckBig,
  title: "ValidatingPolicy",
  description: "For validation of Kubernetes resources or arbitrary JSON payloads using CEL expressions."
 },
 {
  icon: CircleCheckBig,
  title: "ImageValidatingPolicy",
  description: "Dedicated solely to verifying container images: their signatures, attestations, SBOMs, etc."
 },
 {
  icon: CircleCheckBig,
  title: "MutatingPolicy",
  description: "For mutating or modifying resources using CEL first, including patches/ApplyConfiguration."
 },
 {
  icon: CircleCheckBig,
  title: "GeneratingPolicy",
  description: "For creating or cloning resources in response to triggers (e.g. on creation of certain resources), but using CEL for more flexible logic."
 },
 {
  icon: CircleCheckBig,
  title: "DeletingPolicy",
  description: "For controlled cleanup of resources — scheduled deletions or deletions when certain conditions in the cluster are met."
 }
];

export const yamlCEL= [
  { 
    icon: CircleCheckBig,
    title: "Traditional YAML Policies",
    content: 
      `apiVersion: kyverno.io/v1
    kind: ClusterPolicy
    metadata:
        name: require-labels
    spec:
       validationFailureAction: Enforce
       rules:
    name: check-labels
    match:
        any:
    resources:
        kinds:
        - Pod
              validate:
                  message: “Missing required labels”
        pattern:
            metadata:
                            labels:
            app:”?*”
            version:”?*”`
     
  },
  { 
    icon: Zap,
    title: "New CEL-Based Policies",
    content: 
      `apiVersion: kyverno.io/v1alpha1
kind: ValidatingPolicy
metadata:
    name: require-labels-cel
spec:
   rules:
name: check-labels
match:
    any:
resources:
    kinds:
    - Pod
          assert:
             all: 	   
            -  expression: >
		has(object.metadata.labels.app) && 
		has(object.metadat.labels.version)
           message: “Pod must have ‘app’ and ‘version’ labels”`
     
  }
];

export const productsLinks = [
  { href: "#", text: "Features" },
  { href: "#", text: "CEL Policies" },
  { href: "#", text: "Migration Guide" },
  { href: "#", text: "Playground" },
];

export const ResourcesLinks = [
  { href: "#", text: "Documentation" },
  { href: "#", text: "API Reference" },
  { href: "#", text: "Policy Samples" },
  { href: "#", text: "Blog" }
];

export const communityLinks = [
  { href: "#", text: "Github" },
  { href: "#", text: "Slack" },
  { href: "#", text: "Contributing" }
];
