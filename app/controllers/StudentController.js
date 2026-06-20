app.controller("StudentController", function($scope, $http){

    $scope.students = [];

    $http.get("data/students.json")
    .then(function(response){

        $scope.students = response.data;

    });

});