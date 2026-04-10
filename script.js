$(document).ready(function() {
    // custom password rule: A-Z, a-z, 0-9 and special characters
    $.validator.addMethod("strongPassword", function(value, element) {
        return this.optional(element) || /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+/.test(value);
    }, "Password must contain uppercase, lowercase, number and special character.");

$('#signup').validate({
rules:{
     fname:{
        required:true,
        minlength:4,
        maxlength:7
     },
        sname:{
           required:true,
        minlength:4 
        },
        mail:{
           required:true,
        email:true
        },
        password:{
           required:true,
           strongPassword:true
        },
        confirmPassword:{
           required:true,
           equalTo:"#password"
        },
        Day:{
            required:true,
            
        },
        gender:{
            required:true
        }, 
       
},    
 messages:{
            sname:{
                required:"enter sname",
                minlength:"min 4"
            },
            password:{
                required: "Please provide a password",
                strongPassword: "Include upper/lowercase letters, a number and a special character"
            
        
            },
            confirmPassword:{
                required: "Please confirm  your password",
                strongPassword: "do not match"
            }
        }


})
})