const verifyEmailTemplate = ({name, url}) => {
    return `
    <p>Hi ${name},</p>
    <p>Thank you for registering with Vmart.</p>
    <a href=${url} style="padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px;" href="${url}"> 
        Verify Email
    </a>
    `
}


export default verifyEmailTemplate;