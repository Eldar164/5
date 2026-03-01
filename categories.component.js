(function () {
  'use strict';

  angular.module('MenuApp')
  .controller('CategoriesController', CategoriesController)
  .component('categories', {
    template: `
      <ul>
        <li ng-repeat="category in $ctrl.categories">
          <a ui-sref="items({categoryShortName: category.short_name})">
            {{ category.name }}
          </a>
        </li>
      </ul>
    `,
    bindings: {
      categories: '<'
    }
  });

  CategoriesController.$inject = ['categories'];
  function CategoriesController(categories) {
    var $ctrl = this;
    $ctrl.categories = categories;
  }

})();