const qs = require('qs');
const BaseFunctionController = require('./BaseFunction.controller');
const CourseModel = require('../models/Course.model');
const url = require("url");
const formidable = require("formidable");
const fs = require("fs");

class AdminPageController {
    static async getHomePage(req, res) {
        try {
            let userLoginInfo = await BaseFunctionController.readFileHTML('./session/user');
            let html = await BaseFunctionController.readFileHTML('./src/views/admin/HomePage.html');
            
            // Handle empty session file safely
            let customerName = 'Admin';
            if (userLoginInfo && userLoginInfo.toString().trim() && userLoginInfo.toString() !== '{"email":"","password":"","role":""}') {
                try {
                    const parsed = JSON.parse(userLoginInfo.toString());
                    if (parsed.email && parsed.email.trim()) {
                        customerName = parsed.email;
                    }
                } catch (e) {
                    console.log('Error parsing session data:', e.message);
                    customerName = 'Admin';
                }
            }
            
            html = html.replace('{customerName}', customerName);
            res.writeHead(200, {'Content-type': 'text/html'});
            res.write(html);
            res.end();
        } catch (err) {
            console.log('Error in getHomePage:', err.message);
            res.writeHead(500, {'Content-type': 'text/html'});
            res.write('<h1>Internal Server Error</h1>');
            res.end();
        }
    }

    static async getCoursePage(req, res) {
        try {
            let userLoginInfo = await BaseFunctionController.readFileHTML('./session/user');
            let courseInfoDatabase = await CourseModel.getAllCourse();
            let courseHtml = '';
            courseInfoDatabase.forEach(course => {
                // Fix image path by removing /public prefix and ensure it starts with /
                let imagePath = course.imageCourseLink;
                if (imagePath) {
                    if (imagePath.startsWith('/public/')) {
                        imagePath = imagePath.replace('/public/', '/');
                    } else if (!imagePath.startsWith('/')) {
                        imagePath = '/img/' + imagePath;
                    }
                }
                
                courseHtml += `<form method="post"> <div class="card text-center">
                <img class="card-img-top" src="${imagePath}" height="284px" width="160px" alt="Card image cap" onerror="this.src='/img/courses-1.jpg'">
                <div class="card-body">
                    <h5 class="card-title"><a href="/KH1">${course.titleCourse}</a></h5>
                    <p class="card-text">${course.contentCourse}</p>
                </div>
                <a href="/admin/Course/Edit?id=${course.courseID}"><button type="button" class="btn btn-primary">Edit</button></a>
                <button type="submit" name="courseID" value="${course.courseID}" onclick="return confirm('Bạn có chắc muốn Xóa không')" class="btn btn-danger">Delete</button>
                </div></form>`;
            });
            let htmlAdminCoursePage = await BaseFunctionController.readFileHTML('./src/views/admin/CoursePage.html');
            htmlAdminCoursePage = htmlAdminCoursePage.replace('{Course}', courseHtml);
            
            // Handle empty session file safely
            let customerName = 'Admin';
            if (userLoginInfo && userLoginInfo.toString().trim() && userLoginInfo.toString() !== '{"email":"","password":"","role":""}') {
                try {
                    const parsed = JSON.parse(userLoginInfo.toString());
                    if (parsed.email && parsed.email.trim()) {
                        customerName = parsed.email;
                    }
                } catch (e) {
                    console.log('Error parsing session data:', e.message);
                    customerName = 'Admin';
                }
            }
            
            htmlAdminCoursePage = htmlAdminCoursePage.replace('{customerName}', customerName);
            res.writeHead(200, {'Content-type': 'text/html'});
            res.write(htmlAdminCoursePage);
            res.end();
        } catch (err) {
            console.log('Error in getCoursePage:', err.message);
            res.writeHead(500, {'Content-type': 'text/html'});
            res.write('<h1>Internal Server Error</h1>');
            res.end();
        }
    }

    static async deleteCourse(req, res) {
        let data = '';
        req.on('data', chunk => {
            data += chunk;
        });

        req.on('end', async () => {
            try {
                let courseID = qs.parse(data).courseID;
                await CourseModel.deleteCourseByCourseID(+courseID);
                res.writeHead(301, {Location: '/admin/Course'});
                res.end();
            } catch (err) {
                console.log(err.message);
            }
        });
    }

    static async getEditCoursePage(req, res, courseID) {
        try {
            let courseInfoDatabase = await CourseModel.getCourseByCourseID(courseID);
            let {imageCourseLink, titleCourse, contentCourse, priceCourse, describeCourse, teacher, times} = courseInfoDatabase[0];
            let userLoginInfo = await BaseFunctionController.readFileHTML('./session/user');
            let htmlAdminEditCoursePage = await BaseFunctionController.readFileHTML('./src/views/admin/EditCoursePage.html');
            
            // Handle empty session file safely
            let customerName = 'Admin';
            if (userLoginInfo && userLoginInfo.toString().trim() && userLoginInfo.toString() !== '{"email":"","password":"","role":""}') {
                try {
                    const parsed = JSON.parse(userLoginInfo.toString());
                    if (parsed.email && parsed.email.trim()) {
                        customerName = parsed.email;
                    }
                } catch (e) {
                    console.log('Error parsing session data:', e.message);
                    customerName = 'Admin';
                }
            }
            
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{customerName}', customerName);
            // Fix image path by removing /public prefix and ensure it starts with /
            let imagePath = imageCourseLink;
            if (imagePath) {
                if (imagePath.startsWith('/public/')) {
                    imagePath = imagePath.replace('/public/', '/');
                } else if (!imagePath.startsWith('/')) {
                    imagePath = '/img/' + imagePath;
                }
            }
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{urlImg}', imagePath);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{titleCourse}', titleCourse);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{contentCourse}', contentCourse);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{priceCourse}', priceCourse);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{describeCourse}', describeCourse);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{teacher}', teacher);
            htmlAdminEditCoursePage = htmlAdminEditCoursePage.replace('{times}', times);
            res.writeHead(200, {'Content-type': 'text/html'});
            res.write(htmlAdminEditCoursePage);
            res.end();
        } catch (err) {
            console.log('Error in getEditCoursePage:', err.message);
            res.writeHead(500, {'Content-type': 'text/html'});
            res.write('<h1>Internal Server Error</h1>');
            res.end();
        }
    }

    static async editCourse(req, res, courseID) {
        console.log('EditCourse called for courseID:', courseID);
        
        const form = new formidable.IncomingForm();
        form.parse(req, async (err, fields, files) => {
            if (err) {
                console.log('Formidable error:', err.message);
                res.writeHead(err.httpCode || 400, {'Content-Type': 'text/plain'});
                res.end(String(err));
                return;
            }
            
            console.log('Fields received:', fields);
            console.log('Files received:', files);
            
            try {
                let {titleCourse, contentCourse, describeCourse, priceCourse, teacher, times} = fields;
                let imageCourseLink;
                
                if (files.imageCourseLink && files.imageCourseLink.originalFilename) {
                    console.log('New image file detected:', files.imageCourseLink.originalFilename);
                    // Có file ảnh mới - copy vào thư mục public/img
                    const oldpath = files.imageCourseLink.filepath;
                    const newpath = './public/img/' + files.imageCourseLink.originalFilename;
                    
                    console.log('Copying file from:', oldpath, 'to:', newpath);
                    await fs.promises.copyFile(oldpath, newpath);
                    console.log('File copied successfully');
                    
                    imageCourseLink = '/public/img/' + files.imageCourseLink.originalFilename;
                } else {
                    console.log('No new image file, keeping current image');
                    // Không có file mới - giữ nguyên ảnh cũ
                    const currentCourse = await CourseModel.getImageCourseLinkByCourseID(courseID);
                    imageCourseLink = currentCourse[0].imageCourseLink;
                    console.log('Current image path:', imageCourseLink);
                }
                
                console.log('Final imageCourseLink:', imageCourseLink);
                console.log('Updating course with data:', {titleCourse, contentCourse, describeCourse, priceCourse, teacher, times});
                
                await CourseModel.updateCourseByCourseID(imageCourseLink, titleCourse, contentCourse, describeCourse, +priceCourse, teacher, times, courseID);
                console.log('Course updated successfully in database');
                
                res.writeHead(301, {Location: '/admin/Course'});
                res.end();
            } catch (err) {
                console.log('Error in editCourse:', err.message);
                console.log('Error stack:', err.stack);
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Internal Server Error: ' + err.message);
            }
        });
    }

    static async getAddCoursePage(req, res) {
        try {
            let userLoginInfo = await BaseFunctionController.readFileHTML('./session/user');
            let htmlAdminAddCoursePage = await BaseFunctionController.readFileHTML('./src/views/admin/AddCoursePage.html');
            
            // Handle empty session file safely
            let customerName = 'Admin';
            if (userLoginInfo && userLoginInfo.toString().trim() && userLoginInfo.toString() !== '{"email":"","password":"","role":""}') {
                try {
                    const parsed = JSON.parse(userLoginInfo.toString());
                    if (parsed.email && parsed.email.trim()) {
                        customerName = parsed.email;
                    }
                } catch (e) {
                    console.log('Error parsing session data:', e.message);
                    customerName = 'Admin';
                }
            }
            
            htmlAdminAddCoursePage = htmlAdminAddCoursePage.replace('{customerName}', customerName);
            res.writeHead(200, {'Content-type': 'text/html'});
            res.write(htmlAdminAddCoursePage);
            res.end();
        } catch (err) {
            console.log('Error in getAddCoursePage:', err.message);
            res.writeHead(500, {'Content-type': 'text/html'});
            res.write('<h1>Internal Server Error</h1>');
            res.end();
        }
    }

    static async addCourse(req, res) {
        const form = new formidable.IncomingForm();
        form.parse(req, async (err, fields, files) => {
            if (err) {
                res.writeHead(err.httpCode || 400, {'Content-Type': 'text/plain'});
                res.end(String(err));
                return;
            }
            const oldpath = files.filetoupload.filepath;
            const newpath = './public/img/' + files.filetoupload.originalFilename;
            fs.copyFile(oldpath, newpath, async function (err) {
                if (err) throw err;
                let {titleCourse, contentCourse, describeCourse, priceCourse, teacher, times} = fields;
                // Lưu vào database với /public để nhất quán
                let imageCourseLink = '/public/img/' + files.filetoupload.originalFilename;
                await CourseModel.addCourse(imageCourseLink, titleCourse, contentCourse, describeCourse, +priceCourse,teacher, times);
                res.writeHead(301, {Location: '/admin/Course'});
                return res.end()
            });
        });
    }

    static async handleCoursePage(req, res) {
        if (req.method === 'GET') {
            await AdminPageController.getCoursePage(req, res);
        } else {
            await AdminPageController.deleteCourse(req, res);
        }
    }

    static async handleEditCoursePage(req, res) {
        let courseID = qs.parse(url.parse(req.url).query).id;
        if (req.method === 'GET') {
            await AdminPageController.getEditCoursePage(req, res, courseID);
        } else {
            await AdminPageController.editCourse(req, res, courseID);
        }
    }

    static async handleAddCoursePage(req, res) {
        if (req.method === 'GET') {
            await AdminPageController.getAddCoursePage(req, res);
        } else {
            await AdminPageController.addCourse(req, res);
        }
    }

}

module.exports = AdminPageController;