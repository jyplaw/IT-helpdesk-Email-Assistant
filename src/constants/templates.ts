export interface DraftTemplate {
  id: string;
  name: string;
  content: string;
}

export interface TemplateCategory {
  category: string;
  templates: {
    English: DraftTemplate[];
    Chinese: DraftTemplate[];
  };
}

// THIS IS THE CONTAINER WHERE YOU CAN TYPE AND EDIT DRAFT TEMPLATES
export const PRESET_TEMPLATES: TemplateCategory[] = [
  {
    category: "Fact Check FAQ",
    templates: {
      English: [
        {
          id: "en-FAQ-1",
          name: "Basic Fact check (Acknowledgment)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: XXX

We understand that you XXX

In order to solve your query, we would like to confirm the below information:
a) Kindly provide us the target PC ID
   - Click the Start menu and open Settings.
   - Select System and click About.
   - Please take a screenshot showing the entire screen displaying your device specifications. 
b) Kindly provide us the access error screenshot
c) Do you able to access previously? When does this issue started to happened?
d) Does other users facing the similar issue?

Looking forward to your reply.

Thank you.`
        },
        {
          id: "en-FAQ-2",
          name: "Basic Fact Check(Outlook or Office365)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: XXX

We understand that you XXX

In order to solve your query, we would like to confirm the below information:
a) Kindly provide us the target PC ID
   - Click the Start menu and open Settings.
   - Select System and click About.
   - Please take a screenshot showing the entire screen displaying your device specifications. 
b) Kindly provide us the access error screenshot
c) Do you able to access Outlook Web Access(OWA) https://outlook.office.com?
d) Do you able to access previously? When does this issue started to happened?
e) Does other users facing the similar issue?

Looking forward to your reply.

Thank you.`
        },
        {
          id: "en-FAQ-3",
          name: "Basic Fact Check(Global Protect)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: XXX

We understand that you XXX

In order to solve your query, we would like to confirm the below information:
a) Kindly provide us the target PC ID
   - Click the Start menu and open Settings.
   - Select System and click About.
   - Please take a screenshot showing the entire screen displaying your device specifications. 
b) Kindly provide us the access error screenshot
c) Kindly switch your internet connection to mobile hotspot and connect Global Protect again, does the issue improves?
d) Do you able to connect previously? When does this issue started to happened?

Looking forward to your reply.

Thank you.`
        }
      ],
      Chinese: [
        {
          id: "zh-FAQ-1",
          name: "基本疑难排除（初步回复）",
          content: `尊敬的XXX先生/女士：

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

我们了解您XXX

为了解决您的问题，我们需要确认以下信息：
a) 请提供目标电脑的ID
- 点击“开始”菜单并打开“设置”。
- 选择“系统”并点击“关于”。
- 请截取显示设备规格的完整屏幕截图。
b) 请提供访问错误截图
c) 您之前可以正常访问吗？此问题是什么时候开始出现的？
d) 其他用户是否也遇到过类似问题？

期待您的回复。

谢谢。`
        },
        {
          id: "zh-FAQ-2",
          name: "基本疑难排除（Outlook/Office365程序）",
          content: `尊敬的XXX先生/女士：

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

我们了解您XXX

为了解决您的问题，我们需要确认以下信息：
a) 请提供目标电脑的ID
- 点击“开始”菜单并打开“设置”。
- 选择“系统”并点击“关于”。
- 请截取显示设备规格的完整屏幕截图。
b) 请提供访问错误截图
c) 请问您是否可以正常访问网页版邮箱OWA https://outlook.office.com?
c) 您之前可以正常访问吗？此问题是什么时候开始出现的？
d) 其他用户是否也遇到过类似问题？

期待您的回复。

谢谢。`
        },
        {
          id: "zh-pwd-3",
          name: "基本疑难排除（Global Protect）",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问：XXX

我们了解您XXX。

为了解决您的问题，我们需要确认以下信息：
a) 请提供目标电脑的ID
- 点击“开始”菜单并打开“设置”。
- 选择“系统”并点击“关于”。
- 请截取显示设备规格的完整屏幕截图。
b) 请提供访问错误截图
c) 请您将电脑网络换成手机热点后再尝试连接查看是否有改善?
c) 您之前可以正常连接吗？此问题是什么时候开始出现的？

期待您的回复。

谢谢。`
        },
      ]
    }
  },
  {
    category: "Password reset",
    templates: {
      English: [
        {
          id: "en-pwd-1",
          name: "Password Reset (Acknowledgment)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: Email login password reset for user

We understand that you would like to reset user XXX password.

Please be informed that we will proceed with your request and get back to you once it is complete.

We appreciate your patience while we are working on your case.`
        },
        {
          id: "en-pwd-2",
          name: "Password Reset (Completion Closure)",
          content: `Dear Mr./Ms. XXX,            

Greetings from KOBELCO GLOBAL HELPDESK.            

Kindly be informed that the password reset for the target user has been completed.
User name: 
User ID:
User email address:

Please refer to the password in the attachment. The password for the attachment will be provided in the next email.            

Since your request has been completed, we will proceed to close [Ticket number]. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.  

Following this email, you will receive a link to a survey in a separate email in the format below:            
https:// XX.surveymonkey.com/XXXXXX            
※X is different for each ticket.            
If you wish to participate, please fill it out.            

Thank you for allowing us to serve you.   `
        },
        {
          id: "en-pwd-3",
          name: "Password Reset (If PC not connecting to Kobelco network)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: Email login password reset for user 

We understand that you would like to reset user XXX password.

Before we proceed further, we would like to confirm the below:
1. Is the user connecting to the Kobelco network?
-If the answer for No.1 is no, is the user connecting to Global Protect?

Remark: If user is not connecting to Kobelco network or Global Protect, we will perform password extension for the user.

Looking forward to your reply.

Thank you.`
        }
      ],
      Chinese: [
        {
          id: "zh-pwd-1",
          name: "重设密码（初步回复）",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问：XXX

我们了解您希望申请重置XXX邮箱的密码。

我们将进一步处理您的请求，并将在完成后通知您。

感谢您在此期间的耐心配合。`
        },
        {
          id: "zh-pwd-2",
          name: "重设密码（完成结案）",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

关于此案件，我们想通知您目标用户的密码重置已完成。
用户名：    
用户ID：
邮箱地址：
    
请您参考随附的文件以获取新密码。    
附件密码将在下一封邮件告知。    
    
由于您的请求已完成，因此我们将关闭此案件。    
    
谨通知您，您的案件号码是xxx。    
若您日后对此案件有任何疑问，麻烦您在联络服务人员时告知我们您的案件号码。

您将在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：    
https://XX.surveymonkey.com/XXXXXX    
※每个案件号码的X是不相同的。    
    
若您想参与调查，麻烦您填写调查表。    
    
感谢您。`
        },
        {
          id: "zh-pwd-3",
          name: "重设密码（如果用户电脑没有连接至公司网络）",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问：XXX

我们了解您希望申请重置XXX邮箱的密码。

在继续进行下一步之前，我们需要确认以下事项：
1. 用户是否连接到神钢网络？
- 如果问题 1 的答案为否，用户电脑是否连接到Global Protect？

备注：如果用户未连接到神钢网络或 Global Protect，我们将为其执行密码延长操作。

期待您的回复。

谢谢。`
        },
      ]
    }
  },
  {
    category: "Password Extension",
    templates: {
      English: [
        {
          id: "en-pwdExt-1",
          name: "Password Extension (Acknowledgment)",
          content: `Dear Mr./Ms. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: XXXXXXX 
Inquiry: Email login password extension request

We understand that you would like to extend user XXX password.

Please be informed that we will proceed with your request and get back to you once it is complete.

We appreciate your patience while we are working on your case.`
        },
        {
          id: "en-pwdExt-2",
          name: "Password Extension (Completion Closure)",
          content: `Dear Mr./Ms. XXX,

Greetings from Kobelco Global Helpdesk.
 
We are pleased to inform you that the password extension for the target user (XXX) has been completed. The password extension period will be 186 days from today.
 
Since your request has been completed, we will proceed to close [Ticket number]. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.  
 
Following this email, you will receive a link to a survey in a separate email in the format below:            
https://XX.surveymonkey.com/XXXXXX
※X is different for each ticket.    
If you wish to participate, please fill it out.            

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-pwdExt-1",
          name: "延长密码（初步回复）",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：
案件询问： 

我们了解您希望申请延长用户XXX的密码。

我们将进一步处理您的请求，并将在完成后通知您。

感谢您在此期间的耐心配合。`
        },
        {
          id: "zh-pwdExt-2",
          name: "延长密码（完成结案）",
          content: `尊敬的XXX先生/女士，

您好，我们是神钢全球服务台。

关于此案件，我们想通知您目标用户（XXX）的密码延期已完成。密码的延长期限将从今日起为186天。
由于您的请求已完成，因此我们将关闭此案件。    
    
谨通知您，您的案件号码是xxx。    
若您日后对此案件有任何疑问，麻烦您在联络服务人员时告知我们您的案件号码。

您将在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：    
https://XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。    
    
若您想参与调查，麻烦您填写调查表。    
    
感谢您。`
        }
      ]
    }
  },  
  {
    category: "Escalation Acknowledgment",
    templates: {
      English: [
        {
          id: "en-Acknowledgement-1",
          name: "Acknowledgment",
          content: `Dear Mr./Ms. XXXX,

Thank you for providing the information.

Please be informed that we will review your information and provide you with an update as soon as possible.

We appreciate your patience while we are working on your case.
`
        }
      ],
      Chinese: [
        {
          id: "zh-Acknowledgment-1",
          name: "感谢提供信息",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

感谢您提供的信息。
 
我们将根据此信息进行后续处理。
一旦有任何更新，我们将在第一时间通知您。
 
感谢您在此期间的耐心配合。`
        },
      ]
    }
  },
  {
    category: "Closure Template",
    templates: {
      English: [
        {
          id: "en-Closure-1",
          name: "Closure Template",
          content: `Dear Mr.XXXX,

Greetings from KOBELCO GLOBAL HELPDESK./Thank you for your feedback.


Since there is no further assistance, we will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket.

To participate, please fill it out.

Thank you for allowing us to serve you.
`
        }
      ],
      Chinese: [
        {
          id: "zh-Closure-1",
          name: "案件完结",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

感谢您的回复。/感谢您的确认。

由于此案件已无需任何协助，因此，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        },
      ]
    }
  },
  {
    category: "General account creation/removal Request",
    templates: {
      English: [
        {
          id: "en-gen-1",
          name: "General Request (Acknowledgment)",
          content: `Dear Mr. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: 
Inquiry: 
 
Thank you for submitting the application form. We understand that you would like to XXX.

Please be informed that we will proceed with your request and get back to you once it is complete.

We appreciate your patience while we are working on your case.`
        },
        {
          id: "en-gen-2",
          name: "General account creation Request (Completion Closure)",
          content: `Dear Mr./Ms. xxx,

Greetings from KOBELCO GLOBAL HELPDESK!

Regarding your query, we would like to inform you that the user account creation has been completed with the below information:

"Personal_email_address" request now also can be submitted via the following URL.
Please use this method as it is a smoother process than the traditional application method.

URL: https://apps.powerapps.com/play/e/default-824ebce5-dba5-4070-9911-126ad050e9be/a/0a3c9d31-6aec-44d8-aacf-2d6f042dbb38?tenantId=824ebce5-dba5-4070-9911-126ad050e9be&source=portal

Since your request has been completed, we will proceed to close Ticket#XXX. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https://XX.surveymonkey.com/XXXXXX
※X is different for each ticket.

To participate, please fill it out.

Thank you for allowing us to serve you.`
        },
        {
          id: "en-gen-3",
          name: "General user account removal Request (Completion Closure)",
          content: `Dear Mr./Ms. XXXX,

Greetings from KOBELCO GLOBAL HELPDESK!

Please be informed, we have discarded the below user account:

We will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket. 

To participate, please fill it out.

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-gen-1",
          name: "一般请求（初步回复）",
          content: `尊敬的XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

感谢您提供的申请书。我们了解您想要XXX
 
我们将进一步处理您的请求，并将在完成后通知您。
 
感谢您在此期间的耐心配合。`
        },
        {
          id: "zh-gen-2",
          name: "一般账号创建请求（完成结案）",
          content: `尊敬的XX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

关于此案件，我们已完成个人账户的新建操作，详情如下：

谨通知您，您的案件号码是xxx。
若您日后对此案件有任何疑问，麻烦您在联络服务人员时告知我们您的案件号码。

“个人账户废改申请”现已可以通过以下网址提交。
与传统的申请流程相比，这项流程更为顺畅。

链接：https://apps.powerapps.com/play/e/default-824ebce5-dba5-4070-9911-126ad050e9be/a/0a3c9d31-6aec-44d8-aacf-2d6f042dbb38?tenantId=824ebce5-dba5-4070-9911-126ad050e9be&source=portal

您将在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https://XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您想参与调查，麻烦您填写调查表。

感谢您。`
        },
        {
          id: "zh-gen-3",
          name: "一般账号废除请求（完成结案）",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们已完成废除以下用户邮箱账号：


由于此案件已无需任何协助，因此，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        },
      ]
    }
  },
  {
    category: "Global Protect account(Prisma-Exiv)",
    templates: {
      English: [
        {
          id: "en-vpn-1",
          name: "Global Protect(Prisma-Exiv) user account creation/removal",
          content: `Dear Mr. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: 
Inquiry: 
 
Thank you for submitting the application form. We understand that you would like to XXX.

Please be informed that we will proceed with your request and get back to you once it is complete.

We appreciate your patience while we are working on your case.`
        },
        {
          id: "en-vpn-2",
          name: "Global Protect(Prisma-Exiv) user account create completion",
          content: `Dear Mr./Ms. XXXX,

Greetings from Kobelco Global Helpdesk.

As per your request, the registration of Prisma-Exiv has been completed as below:
Login ID: XXXX@kobelco.com
Password: Password used for Windows login/Office365/Teams

*Please note that the tool has been migrated from WINK-Exiv (AnyConnect) to Prisma-Exiv (Global Protect), so please login to the Global Protect using the above account.
 
Since the request has been completed, we will proceed to close Ticket#XXXX. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.
 
Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https://XX.surveymonkey.com/XXXXXX
※X is different for each ticket.
 
To participate, please fill it out.

Thank you for allowing us to serve you.`
        },
        {
          id: "en-vpn-3",
          name: "Global Protect(Prisma-Exiv) user account rmeoval completion",
          content: `Dear Mr./Ms. XXXX,

Greetings from KOBELCO GLOBAL HELPDESK!

Please be informed, we have discarded the below user account:

We will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket. 

To participate, please fill it out.

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-vpn-1",
          name: "Global Protect(Prisma-Exiv)账号创建/移除申请",
          content: `尊敬的XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

感谢您提供的申请书。我们了解您想要XXX
 
我们将进一步处理您的请求，并将在完成后通知您。
 
感谢您在此期间的耐心配合。`
        },
        {
          id: "zh-vpn-2",
          name: "Global Protect(Prisma-Exiv)创建申请完成",
          content: `尊敬的XX先生/女士，

您好，我们是神钢全球服务台。

我们已完成Prisma-Exiv账户的注册申请，详情如下：
登录ID :  XXXX@kobelco.com
密码    ：请使用登录Windows/Office365/Teams的密码

备注：WINK-Exiv（AnyConnect）已迁移至 Prisma-Exiv（GlobalProtect），因此请使用上述帐户登录 Global Protect。

由于您的请求已完成，因此我们将关闭此案件。

谨通知您，您的案件号码是xxx。
若您日后对此案件有任何疑问，麻烦您在联络服务人员时告知我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https://XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您想参与调查，麻烦您填写调查表。

感谢您。`
        },
        {
          id: "zh-vpn-3",
          name: "Global Protect(Prisma-Exiv)移除申请完成",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们已完成废除以下用户Prisma-Exiv账号：


由于此案件已无需任何协助，因此，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        }
      ]
    }
  },
  {
    category: "Decryption password",
    templates: {
      English: [
        {
          id: "en-decryptionpwd-1",
          name: "Decryption password",
          content: `Dear Mr. /Ms. XXX.

Greetings from KOBELCO GLOBAL HELPDESK!

The attachment decompression password in the previous email is "Kobelco2026".

If you have any further inquiries, please feel free to contact us.`
        }
      ],
      Chinese: [
        {
          id: "zh-decryptionpwd-1",
          name: "解压缩密码",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

上一封邮件中的附件密码是 “Kobelco2026”。

如果您有任何进一步的询问，请随时与我们联系。`
        }
      ]
    }
  },
  {
    category: "Intune Request",
    templates: {
      English: [
        {
          id: "en-Intune-1",
          name: "Intune Registration Request",
          content: `Dear Mr. XXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: 
Inquiry: 
 
Thank you for submitting the application form. We understand that you would like to XXX.

Please be informed that we will proceed with your request and get back to you once it is complete.

We appreciate your patience while we are working on your case.`
        },
        {
          id: "en-Intune-2",
          name: "Intune Completion Request",
          content: `Dear Mr./Ms. XXXX,

Greetings from KOBELCO GLOBAL HELPDESK!

Please be informed, we have register the target user Intune device.

Kindly refer to the attached installation manual and setup the Intune on the user device.

We will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket. 

To participate, please fill it out.

Thank you for allowing us to serve you.`
        },
        {
          id: "en-Intune-3",
          name: "Intune device removal Request",
          content: `Dear Mr./Ms. XXXX,

Greetings from KOBELCO GLOBAL HELPDESK!

Please be informed, we have removed the target user Intune device successfully.

We will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket. 

To participate, please fill it out.

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-intune-1",
          name: "Intune设备注册申请",
          content: `尊敬的XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

感谢您提供的申请书。我们了解您想要XXX
 
我们将进一步处理您的请求，并将在完成后通知您。
 
感谢您在此期间的耐心配合。`
        },
        {
          id: "zh-intune-2",
          name: "Intune设备注册完成申请",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们已完成注册以下Intune设备:

请您查看此邮件随附的安装指引书在该设备上设置Intune。
附件的密码将会在下一封邮件通知。

由于此案件已无需任何协助，因此，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        },
        {
          id: "zh-intune-3",
          name: "Intune设备废除完成申请",
          content: `尊敬的 XXX，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们已完成废除以下Intune设备：


由于此案件已无需任何协助，因此，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        }
      ]
    }
  },
  {
    category: "Schedule Remote",
    templates: {
      English: [
        {
          id: "en-ScheduleRemote-1",
          name: "TeamViewer Remote Schedule",
          content: `Dear Mr./Ms. XXXXX,

Greetings from Kobelco Global Helpdesk.

In order to solve your query, we would like to conduct the remote session to XXXXXXXX (action for remote).

Kindly provide your preferred date and time to conduct the remote session.
Preferred date/time 1:_____________ (Country time zone)
Preferred date/time 2:_____________ (Country time zone)
Preferred date/time 3:_____________ (Country time zone)
*Kindly provide a time in 24 hours prior notice so that GHD can arrange for the remote session.

Note:
1. Please be informed that your attendance is required during the remote session.
2. Remote session may take around 1 hour.
3. Please install TeamViewer Full Client on your PC.
TeamViewer Full Client download link:
https://www.teamviewer.com/download/windows/
If TeamViewer already installed, the above is not necessary.

Looking forward to your response.`
        },
        {
          id: "en-ScheduleRemote-2",
          name: "TeamViewer Remote Schedule Confirmation",
          content: `Dear Mr./Ms. XXXXXX,

Thank you for providing the remote session time.

Please be informed that we will conduct the remote session at <date of confirmed remote> <time> (Country time).

Kindly share the TeamViewer User ID and password 10~30minutes before above remote session time.
Please don’t close TeamViewer until we have joined the remote session.

Should there be any further questions, please do not hesitate to contact us by phone or email, mentioning the above ticket number.

Thank you.`
        },
        {
          id: "en-ScheduleRemote-3",
          name: "Request Teamviewer ID and password before remote",
          content: `Dear Mr./Ms. XXXXXX,

Greetings from KOBELCO GLOBAL HELPDESK.

Please provide the TeamViewer ID and password for us to perform the remote session shortly.

Should there be any further questions, please do not hesitate to contact us by phone or email, mentioning the above ticket number.

Thank you.`
        }
      ],
      Chinese: [
        {
          id: "zh-ScheduleRemote-1",
          name: "TeamViewer远程日程安排",
          content: `尊敬的XX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

为了进一步的协助您，我们需要进行远程支持以XXXXXXX （远程的操作）。
因此，请您提供三个远程支持的首选日期与时间：
第一个首选日期与时间 ：
第二个首选日期与时间 ：
第三个首选日期与时间 ：
*请提前24小时通知我们您方便的时间，以便GHD安排远程会议。

备注：
1. 在进行远程会话时，我们需要您在电脑前。
2. 远程时间大约1小时。
3. 请您下载TeamViewer Full Client软件。
TeamViewer Full Client下载链接：
https://www.teamviewer.com/download/windows/
如果TeamViewer已安装，则无需执行此操作。

期待您的回复。`
        },
        {
          id: "zh-ScheduleRemote-2",
          name: "TeamViewer远程日程确认",
          content: `尊敬的XX先生/女士，

感谢您提供远程日期与时间。
我们将在《确认远程日期 – 时间》进行远程支持。

请您在以上远程时间前10至30分钟提供TeamViewer ID及密码。
在我们加入TeamViewer远程前， 请不要关闭TeamViewer。

若您无法在预定的日期与时间进行远程，请通知服务台。

感谢您。`
        },
        {
          id: "zh-ScheduleRemote-3",
          name: "远程操作前索取 TeamViewer ID 和密码。",
          content: `尊敬的XX先生/女士，

您好，我们是神钢全球服务台。

我们将在今天（上午/下午）XX时进行远程支持。
为了方便即将进行的远程，请您提供TeamViewer ID及密码。

期待您的回复。`
        }
      ]
    }
  },
  {
    category: "Firewall Alert Detection",
    templates: {
      English: [
        {
          id: "en-FirewallAlert-1",
          name: "Firewall Alert Detection",
          content: `Dear Mr./Ms. (XXX),

Greetings from Kobelco Global Helpdesk.
Ticket number: XXXXXXX 
Inquiry: Firewall Alert Detection[XXX]

We have just received a notification from our Kobelco GITs Firewall Monitoring Team. A loss of connection with the firewall in <<Company name>> has been reported, with the following details:
=====================================================================
■ Alert Information 
Site ID（拠点ID）                         : BranchID
Site Name（拠点名）                       : CompanyName
Alarm message（アラートメッセージ）        : AlertMessage

Occurrence Date & Time（発生日時）        : OccurrenceTime
Recovery Date & Time（回復日時）          : RecoveryTime
==================================================================
Kindly refer to attachment (4.0_Network Trouble Enquiry Sheet_EN&JP) and fill out the necessary information accordingly then send it back to us.

The encryption password for the attachment will be provided in the next email.

Looking forward to your response.`
        },
        {
          id: "en-FirewallAlert-2",
          name: "Firewall Alert Detection(Recovered within 1hour, VPN status OK)",
          content: `Dear Mr./Ms. (XXX),

Greetings from Kobelco Global Helpdesk.
Ticket number: XXXXXXX 
Inquiry: Firewall Alert Detection[XXX]

We have just received a notification from our Kobelco GITs Firewall Monitoring Team. A recovery from loss of connection with the firewall in <<Company name>> has been reported, with the following details:
=====================================================================
■ Alert Information 
Site ID（拠点ID）                         : BranchID
Site Name（拠点名）                       : CompanyName
Alarm message（アラートメッセージ）        : AlertMessage

Occurrence Date & Time（発生日時）        : OccurrenceTime
Recovery Date & Time（回復日時）          : RecoveryTime
==================================================================
Since the firewall has been recovered within 1 hour, We will proceed to close this case. However, if you face the same problem again, please contact us immediately along with this ticket number, and we’ll assist you right away.

Following this e-mail, you will receive a link to a survey in a separate e-mail in the format below:
https:// XX.surveymonkey.com/XXXXXX
※X is different for each ticket. 

To participate, please fill it out.

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-FirewallAlert-1",
          name: "防火墙故障",
          content: `尊敬的XX先生/女士，

您好，我们是神钢全球服务台。
案件号：XXX
案件询问： 防火墙故障通知[XXX]

我们收到来自神钢GITs防火墙团队的通知，并告知贵公司的防火墙发生故障，详细信息如下：
=====================================================================
警报信息：
公司ID ：       <<公司ID>>
公司名称 ：     <<公司名称>>
报错信息 ：     <<警报信息>>

发生时间 ：     <<发生时间>>
恢复时间 ：     <<恢复时间>>
=====================================================================
请您填写随附的网络故障查询表，并将其发送至服务台，以便我们进行下一步调查。
附件密码将在下一封邮件告知您。

期待您的回复。`
        },
        {
          id: "zh-FirewallAlert-2",
          name: "防火墙故障通知(1个小时内恢复，VPN状态OK)",
          content: `尊敬的XX先生/女士，

您好，我们是神钢全球服务台。
案件号：XXX
案件询问： 防火墙故障通知[XXX]

我们收到来自神钢GITs防火墙团队的通知，并告知贵公司的防火墙发生故障，详细信息如下：
=====================================================================
警报信息：
公司ID ：       <<公司ID>>
公司名称 ：     <<公司名称>>
报错信息 ：     <<警报信息>>

发生时间 ：     <<发生时间>>
恢复时间 ：     <<恢复时间>>
=====================================================================
由于贵司防火墙已在一小时内恢复，我们将会把此案件关闭。

谨通知您，您的案件号码是XXX。若您日后对此案件还有什么问题，麻烦您在联络我们服务人员的时候告诉我们您的案件号码。

您将会在这封邮件之后，收到另一封带有满意度调查链接的邮件，格式如下：
https:// XX.surveymonkey.com/XXXXXX
※每个案件号码的X是不相同的。

若您要参与调查，麻烦您填写调查表。

谢谢您。`
        }
      ]
    }
  },
    {
    category: "Follow Up",
    templates: {
      English: [
        {
          id: "en-FollowUp-1",
          name: "1st Follow Up",
          content: `Dear Mr./Ms. XXX,
 
Greetings from KOBELCO GLOBAL HELPDESK!
 
We would like to follow up with you regarding Ticket#XXXXXXX.

As mentioned in the previous e-mail,
[COPY PASTE REQUEST FROM PREVIOUS E-MAIL]

We would really appreciate if you could provide us with the requested details, so that we can proceed to solve this query as soon as possible.
 
Thank you.`
        },
        {
          id: "en-FollowUp-2",
          name: "2nd Follow Up",
          content: `Dear Mr. /Ms. XXX,
 
Greetings from KOBELCO GLOBAL HELPDESK!
 
We are still waiting for your response on our previous e-mail, wherein we requested the following:

[COPY PASTE REQUEST FROM PREVIOUS E-MAIL]

This is 2nd follow up email. In case we don’t receive any response within 3 business day, the helpdesk will automatically close the ticket assuming it is resolved.
However, if you feel otherwise, you can always request to re-open the ticket and we will be glad to assist you.`
        },
        {
          id: "en-FollowUp-3",
          name: "Final Follow Up",
          content: `Dear Mr. /Ms. XXX,
 
Greetings from KOBELCO GLOBAL HELPDESK!
 
This is regarding case number****, about xxx (describe issue/complaint).

Please note, this ticket is marked complete, and we have been trying to get your confirmation on the resolution for a while.
Since we haven’t received your confirmation yet, as part of the process, we are closing the ticket for the time being.

If the problem persists or you have additional queries, please contact us through phone or email and we will open a new ticket to assist you.

Thank you for allowing us to serve you.`
        }
      ],
      Chinese: [
        {
          id: "zh-FollowUp-1",
          name: "1st Follow Up",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们想与您跟进案件号码XXXXXXX。
我们仍在等待您提供所需的信息，以便对此案件进一步调查。
OR
我们仍在等待您提供所需的信息，以便对此案件进一步处理。
【上一份邮件所等待回复的问题】

若有任何更新请告知服务台。

感谢您。`
        },
        {
          id: "zh-FollowUp-2",
          name: "2nd Follow Up",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

我们仍在等待您提供所需的信息，以便对此案件进一步调查。
OR
我们仍在等待您提供所需的信息，以便对此案件进一步处理。
【上一份邮件所等待回复的问题】

这是第二封跟进邮件。如果我们在三个工作日内没有收到任何回复，我们将会关闭此案件。
如果问题还没解决，您可以随时要求服务台重开此案件，我们将很乐意继续协助您。

感谢您。`
        },
        {
          id: "zh-FollowUp-3",
          name: "Final Follow Up",
          content: `尊敬的XXX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

这是关于案件号码XXXX，有关XXX（描述问题）。
由于我们尚未收到您的回复，因此我们已关闭此案件。

如果问题仍然存在或您还有其他问题，请通过电话或邮件与我们联系，我们将开新案件为您提供协助。

感谢您。`
        }
      ]
    }
  },
  {
    category: "Out of scope",
    templates: {
      English: [
        {
          id: "en-OutOfScope-1",
          name: "Out of scope",
          content: `Dear Mr./Ms. XXXXX,

Thank you for contacting KOBELCO GLOBAL HELPDESK!
Ticket number: 
Inquiry: 

We understand that XXX

In order for us to assist further on your query, we require the following detail from you:
1) Is this software used for business purpose?
2) Do you currently have this software-installer in your device?
3) Do you have this software installation manual?

Looking forward to your response.

Thank you`
        }
      ],
      Chinese: [
        {
          id: "zh-OutOfScope-1",
          name: "超出支持范围",
          content: `尊敬的XX先生/女士，

您好，我们是KOBELCO GLOBAL HELPDESK。

谨通知您，您申报的案件已经提交到服务员并被记录在案。
案件号：XXX
案件询问： XXX

我们了解XXX。

为了进一步的协助您，我们希望您可以提供以下信息：
1. 请问该软件是否用于业务及工作需求？
2. 请问电脑目前是否有该软件安装包？
3. 请问您是否有该软件安装手册？
4. 请问是谁协助您下载并安装该软件？
5. 请问您如何获得该软件？（例：从互联网下载或由供应商提供）

期待您的回复。`
        }
      ]
    }
  },
];
