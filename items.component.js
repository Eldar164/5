(function () {
  'use strict';

  angular.module('MenuApp')
  .controller('ItemsController', ItemsController)
  .component('items', {
    template: `
      <ul>
        <li ng-repeat="item in $ctrl.items">
          {{ item.name }} - {{ item.description }}
        </li>
      </ul>
    `,
    bindings: {
      items: '<'
    }
  });

  ItemsController.$inject = ['items'];
  function ItemsController(items) {
    var $ctrl = this;
    $ctrl.items = items;
  }

})();