// Admin JavaScript - Custom functionality for admin pages

$(document).ready(function() {
    'use strict';
    
    // Initialize admin functionality
    initAdmin();
    
    // Form validation for admin forms
    initFormValidation();
    
    // Initialize admin tables
    initAdminTables();
    
    // Initialize admin modals
    initAdminModals();
});

function initAdmin() {
    console.log('Admin functionality initialized');
    
    // Add active class to current nav item
    highlightCurrentNav();
    
    // Initialize tooltips
    $('[data-toggle="tooltip"]').tooltip();
    
    // Initialize popovers
    $('[data-toggle="popover"]').popover();
}

function highlightCurrentNav() {
    const currentPath = window.location.pathname;
    $('.navbar-nav .nav-link').each(function() {
        const href = $(this).attr('href');
        if (href && currentPath.includes(href.replace('/', ''))) {
            $(this).addClass('active');
        }
    });
}

function initFormValidation() {
    // Bootstrap form validation
    if (typeof bootstrap !== 'undefined') {
        // Enable form validation
        const forms = document.querySelectorAll('.needs-validation');
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', event => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    }
    
    // Custom form validation
    $('.admin-form').on('submit', function(e) {
        const form = $(this);
        const requiredFields = form.find('[required]');
        let isValid = true;
        
        requiredFields.each(function() {
            const field = $(this);
            const value = field.val().trim();
            
            if (!value) {
                field.addClass('is-invalid');
                isValid = false;
            } else {
                field.removeClass('is-invalid').addClass('is-valid');
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            showAlert('Vui lòng điền đầy đủ thông tin bắt buộc', 'warning');
        }
    });
    
    // Real-time validation
    $('.admin-form input, .admin-form textarea, .admin-form select').on('blur', function() {
        const field = $(this);
        const value = field.val().trim();
        
        if (field.attr('required')) {
            if (!value) {
                field.addClass('is-invalid');
            } else {
                field.removeClass('is-invalid').addClass('is-valid');
            }
        }
    });
}

function initAdminTables() {
    // Add responsive behavior to admin tables
    $('.admin-table').addClass('table-responsive');
    
    // Add hover effects
    $('.admin-table tbody tr').hover(
        function() {
            $(this).addClass('table-hover');
        },
        function() {
            $(this).removeClass('table-hover');
        }
    );
    
    // Initialize data tables if available
    if (typeof $.fn.DataTable !== 'undefined') {
        $('.admin-table').DataTable({
            responsive: true,
            language: {
                url: '//cdn.datatables.net/plug-ins/1.10.24/i18n/Vietnamese.json'
            }
        });
    }
}

function initAdminModals() {
    // Initialize admin modals
    $('[data-toggle="modal"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this).data('target');
        $(target).modal('show');
    });
    
    // Handle modal form submission
    $('.admin-modal-form').on('submit', function(e) {
        e.preventDefault();
        const form = $(this);
        const submitBtn = form.find('button[type="submit"]');
        const originalText = submitBtn.text();
        
        // Show loading state
        submitBtn.prop('disabled', true).text('Đang xử lý...');
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            submitBtn.prop('disabled', false).text(originalText);
            showAlert('Thao tác thành công!', 'success');
            $('.modal').modal('hide');
        }, 1000);
    });
}

// Utility functions
function showAlert(message, type = 'info') {
    const alertHtml = `
        <div class="admin-alert admin-alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    `;
    
    // Remove existing alerts
    $('.admin-alert').remove();
    
    // Add new alert
    $('.admin-container').prepend(alertHtml);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        $('.admin-alert').fadeOut();
    }, 5000);
}

function showLoading() {
    const loadingHtml = `
        <div class="admin-loading">
            <div class="admin-spinner"></div>
        </div>
    `;
    return loadingHtml;
}

function hideLoading() {
    $('.admin-loading').remove();
}

// AJAX helper functions
function adminAjax(url, method = 'GET', data = null) {
    return $.ajax({
        url: url,
        method: method,
        data: data,
        dataType: 'json',
        beforeSend: function() {
            showLoading();
        },
        complete: function() {
            hideLoading();
        }
    });
}

// Course management functions
function deleteCourse(courseId) {
    if (confirm('Bạn có chắc chắn muốn xóa khóa học này?')) {
        adminAjax(`/admin/course/${courseId}`, 'DELETE')
            .done(function(response) {
                showAlert('Xóa khóa học thành công!', 'success');
                // Reload the page or remove the row
                location.reload();
            })
            .fail(function(xhr) {
                showAlert('Có lỗi xảy ra khi xóa khóa học', 'error');
            });
    }
}

function editCourse(courseId) {
    // Redirect to edit page
    window.location.href = `/admin/course/edit/${courseId}`;
}

// File upload handling
function handleFileUpload(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Show preview if it's an image
            if (file.type.startsWith('image/')) {
                $('.file-preview').html(`<img src="${e.target.result}" class="img-fluid" alt="Preview">`);
            }
        };
        reader.readAsDataURL(file);
    }
}

// Search functionality
function initSearch() {
    $('.admin-search').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        const table = $('.admin-table tbody');
        
        table.find('tr').each(function() {
            const text = $(this).text().toLowerCase();
            if (text.includes(searchTerm)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });
}

// Export functionality
function exportData(format = 'csv') {
    const table = $('.admin-table');
    let data = [];
    
    // Get headers
    const headers = [];
    table.find('thead th').each(function() {
        headers.push($(this).text().trim());
    });
    data.push(headers);
    
    // Get data rows
    table.find('tbody tr').each(function() {
        const row = [];
        $(this).find('td').each(function() {
            row.push($(this).text().trim());
        });
        data.push(row);
    });
    
    // Export based on format
    if (format === 'csv') {
        exportToCSV(data);
    } else if (format === 'excel') {
        exportToExcel(data);
    }
}

function exportToCSV(data) {
    let csvContent = "data:text/csv;charset=utf-8,";
    data.forEach(row => {
        csvContent += row.join(",") + "\r\n";
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "admin_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function exportToExcel(data) {
    // Implementation for Excel export
    showAlert('Tính năng xuất Excel đang được phát triển', 'info');
}

// Initialize search when document is ready
$(document).ready(function() {
    initSearch();
}); 