import React from 'react';
import { Spinner, Row, Col } from 'reactstrap';
import { render } from 'react-dom';
import { Provider } from 'react-redux';
import loadable from '@loadable/component';
import store from './redux';
import './scss/theme.scss';

const Bootstrap = loadable.lib(() => import('bootstrap/dist/css/bootstrap.min.css'));
const AppComponent = loadable(() => import('./App'), {
  // eslint-disable-next-line react/jsx-filename-extension
  fallback: (
    // eslint-disable-next-line react/jsx-filename-extension
    <Row className="justify-content-center text-center d-flex pt-5">
      <Col>
        <Spinner />
      </Col>
    </Row>
  )
});

render(
  <Provider store={store}>
    <Bootstrap />
    <AppComponent />
  </Provider>,
  document.querySelector('#app')
);
