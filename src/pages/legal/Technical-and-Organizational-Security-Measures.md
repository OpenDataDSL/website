Technical and Organizational Security Measures
==============================================================

The technical and organizational security measures to ensure a level of security appropriate to the risks that are presented by the processing of Customer Personal Data

_Last updated 30th November 2026_

These Technical and Organizational Security Measures ("**Security Measures**") are incorporated into and form part of your applicable agreement with OpenDataDSL Ltd ("**OpenDataDSL**") with respect to your use of the Cloud Services (the "**Agreement**"). They describe the security features, processes and controls that apply to the Cloud Services, including the options you can configure yourself.

## 1\. Definitions

The following terms have the following meanings when used in the Security Measures. Any capitalized terms that are not defined in the Security Measures have the meaning provided in your Agreement.

**1.1. "Cloud Provider"** means Microsoft Azure (Azure).

**1.2. "Customer Data"** means any data you or your end users upload into the Cloud Services.

**1.3. "Data Breach"** means a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to Customer Data.

**1.4. "Tenant"** means your organization's account in the Cloud Services, identified by your Microsoft Entra ID directory, together with its environments and data.

**1.5. "OpenDataDSL Systems"** means OpenDataDSL's internal infrastructure, including development, testing and production environments, for the Cloud Services.

**1.6. "Privileged User"** means an OpenDataDSL employee or contractor who has been granted access to Customer Data or OpenDataDSL Systems as required to perform his or her job function.

## 2\. Information Security Program

**2.1. General.** OpenDataDSL maintains administrative, technical and physical safeguards designed to protect Customer Data, and to identify, detect, protect against, respond to and recover from security incidents, in line with applicable Data Protection Laws.

**2.2. Responsibility and Review.** Responsibility for information security sits with OpenDataDSL's senior management. These Security Measures are reviewed at least annually and when there are significant changes to our services, technology or applicable laws. We will not change them in a way that materially weakens the protection of Customer Data.

**2.3. Personnel.** All OpenDataDSL personnel and contractors with access to Customer Data are bound by written confidentiality obligations that survive the end of their engagement. Access is granted according to job role and removed when it is no longer needed, including when a person changes role or leaves.

**2.4. Third Parties.** We assess the security of third-party service providers before using them and require them to commit contractually to confidentiality and security obligations. Our current subprocessors are listed at [Cloud Service Subprocessors](Cloud-Service-Subprocessors).

**2.5. Security Contact.** For security questions or to report a security concern, contact us at [support@opendatadsl.com](mailto:support@opendatadsl.com).

## 3\. Hosting and Encryption

**3.1. Data Centers.** The Cloud Services run on Microsoft Azure in the West Europe region, and Customer Data is stored in MongoDB Atlas running on Azure in Western Europe. Physical security of the data centers is provided by Microsoft, whose certifications are described at [https://www.microsoft.com/en-us/trustcenter/security/azure-security](https://www.microsoft.com/en-us/trustcenter/security/azure-security). Customers may alternatively use their own MongoDB Atlas cluster and Azure resources.

**3.2. Encryption in Transit.** All access to the Cloud Services is over HTTPS using Transport Layer Security (TLS). Connections between our application services and the database are also encrypted with TLS.

**3.3. Encryption at Rest.** Customer Data, including backups, is encrypted at rest using AES-256 storage encryption provided by Microsoft Azure and MongoDB Atlas.

**3.4. Secrets.** Credentials and other secrets that customers store in the Cloud Services are held in Azure Key Vault, either OpenDataDSL's vault or, if configured, the customer's own Azure Key Vault. Secret values are never returned when secrets are listed.

**3.5. Tenant Isolation.** Each Tenant's data is held in its own databases, one per environment. The Tenant for each request is determined from the authenticated identity, not from information supplied in the request.

## 4\. Access Controls

**4.1. Authentication.** Users sign in with their organization's own Microsoft Entra ID account, so multi-factor authentication, Conditional Access and the joining and leaving of users remain under the customer's control. API keys, where used, are issued per user. On request, OpenDataDSL can disable API keys for a Tenant entirely, and can restrict a Tenant to approved source IP address ranges.

**4.2. Authorization.** Access to data and features within a Tenant is controlled by security policies, which can grant or deny actions to named users or Entra ID groups for each service, with optional record filters. New Tenants are created with a default policy giving all of the Tenant's users full access to the Tenant's private data. It is the customer's responsibility to review and apply the policies appropriate to its users.

**4.3. Public Data.** Access to OpenDataDSL-managed public and licensed data is controlled by OpenDataDSL to ensure users only access data they are entitled to.

**4.4. Auditing.** Create, update and delete actions are recorded in each Tenant's audit trail with the user, time and changes made, and previous versions of records are retained. Audit records and version history are retained for the life of the Tenant.

**4.5. OpenDataDSL Personnel Access.** OpenDataDSL personnel do not access your Tenant except at your request, during onboarding, or where needed to investigate and restore service, and access is limited to a small number of named Privileged Users. When OpenDataDSL personnel work in your Tenant, what they can see and do is determined by your Tenant's security policies, in the same way as for your own users. You can limit or remove OpenDataDSL's access by replacing policies that apply to all users with policies naming your own users or groups, and by adding policies naming OpenDataDSL with only the rights you choose. Changes made by OpenDataDSL personnel are recorded under their own identity.

**4.6. Partner Access.** Where you work with an implementation partner, the partner can only access your Tenant or your projects after you have authorized it, and you can withdraw that authorization at any time. Authorization is checked on every request, so withdrawal takes effect immediately.

## 5\. OpenDataDSL Systems Security

**5.1. Separation of Environments.** Production and non-production environments are separate. Production Customer Data is not used for development or testing.

**5.2. Software Development and Change Management.** Source code is managed in version control with continuous integration. Changes are tracked against work items, recorded in a release log and deployed to production in scheduled releases. A list of the third-party open source libraries we use is published at [Third-party Libraries](Software-BOM).

**5.3. Monitoring.** OpenDataDSL monitors the health, performance and security of the Cloud Services using centralized platform logging and automated alerting.

## 6\. Contingency Planning

**6.1. High Availability.** The database runs as a MongoDB Atlas replica set across multiple availability zones within the region, with automatic failover if a node fails.

**6.2. Backups.** Customer Data is protected by continuous, incremental backups supporting point-in-time restore. All backups are encrypted at rest.

## 7\. Incident Response and Communications

**7.1. Incident Response.** OpenDataDSL follows a documented process for security incidents covering assessment and classification, containment, eradication and recovery, preservation of logs and evidence, notification of affected customers and authorities where required, and post-incident review to prevent recurrence.

**7.2. Customer Communications.** OpenDataDSL will notify you without undue delay after becoming aware of a Data Breach affecting your Customer Data. The notice will describe, as far as the information available allows, the nature of the Data Breach and the expected resolution. We will then keep you updated on the root cause, potential impact, remediation actions taken and actions planned to prevent a similar event.

## 8\. Audit Reporting

**8.1. Assurance Information.** Upon request, and subject to the confidentiality obligations in the Agreement, we will make available to you (or your independent third-party auditor) information about OpenDataDSL's compliance with these Security Measures, including third-party certifications and audit reports where we hold them.

**8.2. Security Questionnaires.** No more than once per year, we will complete a written security questionnaire provided by you regarding the controls described in these Security Measures.
