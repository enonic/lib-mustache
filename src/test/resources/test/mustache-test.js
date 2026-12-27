var mustache = require('/lib/mustache');

function assertHtmlEquals(res, actual) {
    testInstance.assertHtmlEquals(resolve(res), actual);
}

exports.testRender = function () {
    var view = resolve('view/test.html');
    var result = mustache.render(view, {
            fruits: [
                {
                    name: 'Apple',
                    color: 'Red'
                },
                {
                    name: 'Pear',
                    color: 'Green'
                }
            ]
        }
    );

    assertHtmlEquals('view/test-result.html', result);
};

exports.testRenderWithPartials = function () {
    var result = mustache.render(resolve('view/with-partials.html'), {
        fruits: [
            { name: 'Apple', color: 'Red' },
            { name: 'Pear', color: 'Green' }
        ]
    }, {
        fruit: resolve('view/fruit-row.html'),
        details: resolve('view/fruit-details.html')
    });

    assertHtmlEquals('view/test-result.html', result);
};

exports.testExamples = function () {
    testInstance.runScript('/lib/examples/mustache/render.js')
};
