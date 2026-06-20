app.config(function($routeProvider){

    $routeProvider

    .when("/",{
        templateUrl:"app/views/home.html",
        controller:"HomeController"
    })

    .when("/students",{
        templateUrl:"app/views/students.html",
        controller:"StudentController"
    })

    .when("/about",{
        templateUrl:"app/views/about.html",
        controller:"AboutController"
    })

    .otherwise({
        redirectTo:"/"
    });

});