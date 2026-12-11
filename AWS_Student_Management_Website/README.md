# StudentHub – AWS S3 Static Website Hosting Project

## Project overview
StudentHub is a responsive student-record management demo built with HTML5, CSS3 and vanilla JavaScript. It demonstrates how a static website can be deployed and hosted using **Amazon S3 static website hosting**.

The dashboard supports adding, viewing, searching, editing and deleting demo student records, plus exporting records to CSV.

> **Important architecture note:** This is a static frontend demonstration. Records are saved in the visitor's browser using `localStorage`; they are not stored in AWS S3 or a shared database. Do not enter real student or personal information. For a production system, connect a secure backend and database (for example, API Gateway + Lambda + RDS/DynamoDB) with proper authentication and authorization.

## Project files
- `index.html` – page structure and student form.
- `style.css` – responsive dashboard styling.
- `app.js` – search, CRUD demo operations, browser storage and CSV export.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add, edit, search and delete sample student records.
4. Use **Export CSV** to download the current records.

No build tools or package installation are required.

## Deploy on Amazon S3
1. Sign in to the AWS Management Console.
2. Open **Amazon S3** and create a bucket with a globally unique name, for example `studenthub-demo-yourname-2026`.
3. Choose the AWS Region you want to use. Keep Block Public Access enabled while creating the bucket.
4. Open the bucket's **Properties** tab. Under **Static website hosting**, choose **Edit**, enable it, choose **Host a static website**, set the index document to `index.html`, and save.
5. Open the **Permissions** tab. For this public static website demonstration only, review the public-access settings and disable the bucket-level Block Public Access settings that prevent the website policy, if your organization permits it.
6. Add the following bucket policy, replacing `YOUR_BUCKET_NAME` with the exact bucket name:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadForWebsiteFiles",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```

7. Open the **Objects** tab and upload `index.html`, `style.css`, and `app.js` to the bucket root (not inside a subfolder).
8. Return to **Properties** → **Static website hosting** and open the **Bucket website endpoint**.
9. Test the website in your browser.

AWS console labels can change. If the account or organization does not permit public bucket policies, use an approved private-origin architecture such as CloudFront with Origin Access Control instead of weakening account-level security controls.

## Security and cost notes
- The public-read bucket policy makes uploaded website files publicly readable. Never upload passwords, credentials, private student data, or confidential files.
- S3 website endpoints are HTTP-only. For HTTPS and a custom domain, use CloudFront (and optionally AWS Certificate Manager).
- Remove the demo bucket and resources when finished if you no longer need them. Check AWS pricing for your region and usage; charges may apply.

## GitHub upload
1. Create a public repository named `AWS-Student-Management-System`.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `app.js`, and `README.md`.
4. Commit the changes.
5. Add the deployed S3 website endpoint to the repository's About section after deployment.

## Resume description
**StudentHub – Static Website Hosting on AWS S3**
- Developed a responsive student management dashboard using HTML5, CSS3 and JavaScript.
- Implemented browser-based CRUD operations, search, filtering and CSV export.
- Configured Amazon S3 static website hosting and learned bucket permissions and cloud deployment concepts.
