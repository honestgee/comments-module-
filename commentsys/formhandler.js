$(document).ready(function() {
    const studentRecords = [];

    $('#registrationForm').on('submit', function(event) {
        event.preventDefault();

        const messageBox = $('#messageBox');
        messageBox.addClass('hidden').removeClass('success error').text('');

        const password = $('#password').val();
        const confirmPassword = $('#confirmPassword').val();

        if (password !== confirmPassword) {
            messageBox.removeClass('hidden').addClass('error').text('Error: Passwords do not match.');
            return;
        }

        const studentData = {
            fullName: $('#fullName').val().trim(),
            email: $('#email').val().trim(),
            password: password,
            gender: $('input[name="gender"]:checked').val(),
            course: $('#course').val()
        };

        studentRecords.push(studentData);

        messageBox.removeClass('hidden').addClass('success').text('Registration successful! Welcome to the course.');

        $('#registrationForm')[0].reset();
    });
});
