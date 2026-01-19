# 🔧 TestLink Troubleshooting Guide

## Common Issues and Solutions

---

## 1. XML Import Issues

### Problem: "Failed to import XML file"
**Possible Causes:**
- Wrong file format selected
- Corrupted XML file
- Incorrect file path

**Solutions:**
1. Verify you selected "TestLink XML" as file type (not CSV or other formats)
2. Re-download the `testlink-test-cases.xml` file
3. Check file is not open in another program
4. Try uploading from a different location (copy to Desktop)

### Problem: "XML parsing error"
**Solutions:**
1. Open XML file in a text editor to verify it's not corrupted
2. Check file encoding is UTF-8
3. Ensure file starts with `<?xml version="1.0" encoding="UTF-8"?>`
4. Try importing on a different browser

### Problem: "Some test cases not imported"
**Solutions:**
1. Check import summary for error messages
2. Verify all 27 test cases are in the XML file
3. Look for duplicate test case IDs
4. Check TestLink logs for detailed errors

---

## 2. Project Setup Issues

### Problem: "Cannot create project"
**Solutions:**
1. Check you have admin rights in TestLink
2. Verify project name doesn't already exist
3. Try a different project prefix
4. Clear browser cache and try again

### Problem: "Project created but not visible"
**Solutions:**
1. Refresh the page (F5)
2. Check project dropdown in top-right corner
3. Verify you're logged in with correct account
4. Check TestLink database connection

---

## 3. Test Plan Issues

### Problem: "Cannot create test plan"
**Solutions:**
1. Verify project is selected
2. Check test plan name is unique
3. Ensure "Active" checkbox is checked
4. Try creating with minimal information first

### Problem: "Cannot add test cases to test plan"
**Solutions:**
1. Verify test plan exists and is active
2. Check test cases are in Test Specification
3. Ensure you're in correct project
4. Try adding one test case at a time

---

## 4. Test Execution Issues

### Problem: "Cannot see test cases in execution"
**Solutions:**
1. Verify test cases are added to test plan
2. Check build is created and selected
3. Ensure test plan is active
4. Refresh the execution page

### Problem: "Cannot mark test results"
**Solutions:**
1. Check you have execution rights
2. Verify build is open (not closed)
3. Ensure test case is assigned to you
4. Try a different browser

### Problem: "Results not saving"
**Solutions:**
1. Click "Save" button (don't just close)
2. Check for JavaScript errors in browser console
3. Verify database connection
4. Try without attaching screenshots first

---

## 5. Report Generation Issues

### Problem: "Cannot generate report"
**Solutions:**
1. Verify test plan is selected
2. Check at least one test is executed
3. Ensure build is selected
4. Try different report format (HTML instead of PDF)

### Problem: "Report is empty"
**Solutions:**
1. Verify test cases are executed
2. Check correct test plan and build selected
3. Ensure "Include test case details" is checked
4. Try generating for one module first

### Problem: "PDF export not working"
**Solutions:**
1. Try HTML export first
2. Check PDF library is installed in TestLink
3. Use browser's "Print to PDF" on HTML report
4. Check TestLink configuration for PDF support

---

## 6. Browser Issues

### Problem: "TestLink not loading properly"
**Solutions:**
1. Clear browser cache and cookies
2. Try incognito/private mode
3. Use different browser (Chrome recommended)
4. Disable browser extensions
5. Check JavaScript is enabled

### Problem: "Buttons not working"
**Solutions:**
1. Check JavaScript is enabled
2. Clear browser cache
3. Try different browser
4. Check for JavaScript errors in console (F12)

---

## 7. Performance Issues

### Problem: "TestLink is very slow"
**Solutions:**
1. Close unnecessary browser tabs
2. Restart TestLink server
3. Check database performance
4. Clear TestLink cache
5. Restart your computer

### Problem: "Import taking too long"
**Solutions:**
1. Be patient - 27 test cases may take 1-2 minutes
2. Don't refresh page during import
3. Check server resources
4. Try importing smaller batches

---

## 8. Access Issues

### Problem: "Cannot login to TestLink"
**Solutions:**
1. Verify TestLink is running (check URL)
2. Check username and password
3. Verify database is running
4. Check TestLink installation

### Problem: "Insufficient permissions"
**Solutions:**
1. Check your user role
2. Ask admin to grant necessary permissions
3. Verify you're assigned to the project
4. Check role has execution rights

---

## 9. Data Issues

### Problem: "Test cases missing after import"
**Solutions:**
1. Check correct project is selected
2. Expand all tree nodes
3. Use search function to find test cases
4. Check import log for errors
5. Try re-importing

### Problem: "Test steps not showing"
**Solutions:**
1. Click on test case name to view details
2. Check test case was imported completely
3. Verify XML file has step information
4. Try viewing in Test Specification

---

## 10. OrangeHRM Access Issues

### Problem: "Cannot access OrangeHRM demo site"
**Solutions:**
1. Check internet connection
2. Verify URL: https://opensource-demo.orangehrmlive.com/
3. Try different browser
4. Check if site is down (try later)
5. Use local installation if available

### Problem: "Login not working on OrangeHRM"
**Solutions:**
1. Use correct credentials: Admin / admin123
2. Check caps lock is off
3. Clear browser cache
4. Try incognito mode
5. Verify demo site is operational

---

## 🆘 Emergency Procedures

### If Nothing Works:

1. **Restart Everything:**
   - Close all browsers
   - Restart TestLink server
   - Restart database
   - Restart computer
   - Try again

2. **Manual Entry Fallback:**
   - If XML import fails completely
   - Create test suites manually
   - Copy test cases from TESTLINK_SUMMARY.md
   - Enter test cases one by one
   - Time-consuming but guaranteed to work

3. **Alternative Approach:**
   - Use Excel/Google Sheets for test cases
   - Execute tests manually
   - Document results in spreadsheet
   - Create manual report
   - Not ideal but acceptable

---

## 📞 Getting Help

### Before Contacting Support:

1. **Check Documentation:**
   - TESTLINK_COMPLETE_GUIDE.md
   - VISUAL_WALKTHROUGH.md
   - QUICK_REFERENCE.md

2. **Gather Information:**
   - What were you trying to do?
   - What error message did you see?
   - What browser are you using?
   - Screenshot of the error

3. **Try Basic Fixes:**
   - Refresh page
   - Clear cache
   - Try different browser
   - Restart TestLink

### Contact Instructors:
- erkuandlove@gmail.com
- mengaye.pro@gmail.com

**Include in your email:**
- Description of the problem
- Steps you've already tried
- Screenshots of errors
- Your TestLink version
- Browser and OS information

---

## ✅ Prevention Tips

### To Avoid Issues:

1. **Before Starting:**
   - Verify TestLink is working
   - Test with a sample project first
   - Backup XML file
   - Have stable internet connection

2. **During Work:**
   - Save frequently
   - Don't close browser tabs abruptly
   - Take breaks to avoid mistakes
   - Keep notes of what you do

3. **Best Practices:**
   - Use Chrome or Firefox
   - Keep TestLink updated
   - Regular database backups
   - Document any custom changes

---

## 🎯 Quick Diagnostic Checklist

If something's wrong, check:

- [ ] TestLink is running and accessible
- [ ] Correct project is selected
- [ ] User has necessary permissions
- [ ] Browser cache is clear
- [ ] JavaScript is enabled
- [ ] Internet connection is stable
- [ ] XML file is not corrupted
- [ ] Database is running
- [ ] No JavaScript errors in console
- [ ] Using supported browser

---

## 📊 Known Limitations

### TestLink Limitations:
- Large imports may be slow
- PDF export requires additional setup
- Some features need specific permissions
- Browser compatibility varies

### Workarounds:
- Import in smaller batches if needed
- Use HTML export instead of PDF
- Request admin access if needed
- Use Chrome for best compatibility

---

## 🔍 Debug Mode

### Enable Debug Information:

1. **Browser Console:**
   - Press F12
   - Go to Console tab
   - Look for errors (red text)
   - Screenshot and report

2. **TestLink Logs:**
   - Check TestLink installation folder
   - Look in logs directory
   - Find recent error logs
   - Share with admin if needed

---

## 💡 Pro Tips

1. **Save Your Work:**
   - Export test cases after import
   - Backup TestLink database
   - Keep copy of XML file

2. **Test First:**
   - Try with one test case first
   - Verify everything works
   - Then proceed with full import

3. **Document Issues:**
   - Keep notes of problems
   - Screenshot errors
   - Track solutions that work

---

**Remember**: Most issues have simple solutions. Stay calm, check this guide, and try basic fixes first! 🚀
