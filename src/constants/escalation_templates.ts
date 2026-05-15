import { TemplateCategory } from './templates';

// THIS IS THE CONTAINER WHERE YOU CAN TYPE AND EDIT ESCALATION TEMPLATES
export const ESCALATION_TEMPLATES: TemplateCategory[] = [
  {
    category: "Password Reset",
    templates: {
      English: [
        {
          id: "en-PasswordReset-1",
          name: "Password Reset",
          content: `Dear SO team,

Kindly assists reset the target user password below:
User ID: 
Email address: 

At the same time, kindly share the target user account status screenshot after password reset.

Thank you`
        },
        {
          id: "en-PasswordReset-2",
          name: "Password Extension",
          content: `Dear SO team,

Kindly assists to EXTEND the target user password below:
User ID: 
Email address: 

At the same time, kindly share the target user account status screenshot after password reset.

Thank you`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "EPD",
    templates: {
      English: [
        {
          id: "en-EPD-1",
          name: "User account creation(PowerApps)",
          content: `Dear SO team,

Kindly assists create target user account below:

/PowerApps/

Thank you`
        },
        {
          id: "en-EPD-2",
          name: "User account creation(Form)",
          content: `Dear SO team,

Kindly assists create target user account by refer to the attached application form.

Thank you`
        },
        {
          id: "en-EPD-3",
          name: "User account deletion(PowerApps)",
          content: `Dear SO team,

Kindly assists delete target user account below:

/PowerApps/

Thank you`
        },
        {
          id: "en-EPD-4",
          name: "User account deletion(Form)",
          content: `Dear SO team,

Kindly assists deletion target user account by refer to the attached application form.

Thank you`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "Shared Mailgroup request",
    templates: {
      English: [
        {
          id: "en-SharedMailgroup-1",
          name: "Shared mailbox account creation",
          content: `Dear SO Team,

Please create the email group by refer to the attached application form

Thank you.`
        },
        {
          id: "en-SharedMailgroup-2",
          name: "Shared mailbox add member",
          content: `Dear SO Team,

Please add this user to the email group below:
Mail group: xxx
User ID: 
Name: 
Email Address: 

Thank you.`
        },
        {
          id: "en-SharedMailgroup-3",
          name: "Shared mailbox remove member",
          content: `Dear SO Team,

Please remove this user to the email group below:
Mail group: xxx
User ID: 
Name: 
Email Address: 

Thank you.`
        },
        {
          id: "en-SharedMailgroup-4",
          name: "Shared Mailgroup account deletion",
          content: `Dear SO team,

Kindly assists deletion target Shared Mailgroup account by refer to the attached application form.

Thank you`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "Admin Right Access request",
    templates: {
      English: [
        {
          id: "en-AdminRight-1",
          name: "Admin right access request(Within 7 days)",
          content: `Dear SO Team,

Please grant the admin right access to the below user by refer to the attached application form
User ID:
Email address:
PC ID:

Thank you.`
        },
        {
          id: "en-AdminRight-2",
          name: "Admin right access request(More than 7 days)",
          content: `Dear JP Team,

ITP information(Bold and underline this line)
Name:
Email:
Company:
Site ID:

ITP request to grant the admin right access more than 7 days to the below user. Kindly refer to the attached application form for further information:
User ID: XXX
Email address: XXX
PC ID: XXX
Reason: XXX

Kindly convey the above information to KSC and assists to grant the admin right access to the target user.

Thank you.`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "SS1",
    templates: {
      English: [
        {
          id: "en-SS1-1",
          name: "SS1 Decryption request(Within 7 days)",
          content: `Dear SO Team,

Please decrypt the SS1 to the target PC by refer to the attached application form.

Thank you.`
        },
        {
          id: "en-SS1-2",
          name: "SS1 Decryption(More than 7 days)",
          content: `Dear JP Team,

ITP information(Bold and underline this line)
Name:
Email:
Company:
Site ID:

ITP request to decrypt the target PC SS1 for more than 7 days to the below PC. Kindly refer to the attached application form for further information:
User ID: XXX
Email address: XXX
PC ID: XXX
Reason: XXX

Kindly convey the above information to KSC and assists to grant the admin right access to the target user.

Thank you.`
        },
        {
          id: "en-SS1-3",
          name: "SS1 Device Registration",
          content: `Dear SO Team,

Please assists to register the target device into the SS1 by refer to the attached application form.

Thank you.`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "MFA Reset",
    templates: {
      English: [
        {
          id: "en-MFAreset-1",
          name: "MFA reset",
          content: `Dear SO Team,

Kindly reset the below user MFA settings.
User ID: XXX
Email address: XXX

Thank you.`
        }
      ],
      Chinese: []
    }
  },
  {
    category: "ITP information",
    templates: {
      English: [
        {
          id: "en-ITPinformation-1",
          name: "ITP information",
          content: `ITP information
Name:
Email:
Company:
Site ID: `
        }
      ],
      Chinese: []
    }
  },
  {
    category: "Firewall Status Report",
    templates: {
      English: [
        {
          id: "en-FirewallStatusReport-1",
          name: "Firewall Status Report",
          content: `Dear JP team,

ITP information
Name:
Email:
Company:
Site ID: 

We've received the FW alert from as below:
=====================================================================
■ Alert Information
xx
==================================================================

The firewall alert has now recovered. At the same time, we have sent emails and called out to ITP to fill out the Network Enquiry Sheet but the ITP has not responded.

Regarding the situation, kindly convey the above update to KOAN, since the firewall has recovered from now, seek for KOAN approval to close this case.

Thank you.`
        }
      ],
      Chinese: []
    }
  }
];
