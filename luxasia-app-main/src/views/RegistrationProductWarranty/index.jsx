import React from 'react';
import { Card, CardBody, CardTitle, Row, Col, CardText, Form } from 'reactstrap';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import bannerBg from '../../assets/Rectangle-18.png';

export default function RegistrationProductWarranty() {
  return (
    <>
      <Card>
        <Row className="productwarrentybannermargins">
          <Col
            xs="8"
            className="bannerBackground px-0 d-flex align-items-center justify-content-center"
          >
            <CardBody>
              <CardTitle
                tag="h3"
                className="font-weight-bold text-white text-center"
                style={{ fontWeight: 600, fontSize: '32px', fontFamily: 'Montserrat' }}
              >
                Product Warranty
              </CardTitle>
              <CardText
                tag="h6"
                className="text-white text-center"
                style={{ fontWeight: 400, fontSize: '18 px', fontFamily: 'Montserrat' }}
              >
                Check the details of the product warranty.
              </CardText>
            </CardBody>
          </Col>
          <Col xs="4" className="px-0">
            <img src={bannerBg} className="img-fluid" alt="imgtext" />
          </Col>
        </Row>

        <CardBody className="d-flex align-items-center justify-content-center">
          <Box
            sx={{
              width: '100%',
              typography: 'body1'
            }}
          >
            <Row className="align-items-center justify-content-center">
              <Col xs="6">
                <Form>
                  <CardTitle
                    tag="h6"
                    className="text-center"
                    style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                  >
                    Product Warranty Information
                  </CardTitle>
                </Form>
              </Col>
            </Row>
            <Card
              className="mt-2"
              style={{ backgroundColor: '#E5E5E5', marginLeft: '170px', marginRight: '170px' }}
            >
              <Row className="justify-content-center mt-5 mb-5">
                <Col xs="7">
                  <Card className="py-3">
                    <Row className="justify-content-center mt-3 ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Product name
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Washing mechine
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Name of the Customer
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          ARUN
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Email Address
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          arun@testmail.com
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Date of Purchase
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          31-12-2021
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Store Name
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          All In One
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Warranty Starts on
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          31-12-2021
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Warranty Ends on
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          31-12-2021
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Product serial number
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          WM1234567
                        </h6>
                      </Col>
                    </Row>
                    <Row className="justify-content-center ">
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#61615F',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          Warranty Duration
                        </h6>
                      </Col>
                      <Col xs="5">
                        <h6
                          style={{
                            fontWeight: 500,
                            color: '#000000',
                            fontSize: '16px',
                            fontfamily: 'Lato',
                            marginBottom: '20px'
                          }}
                        >
                          1 Yr
                        </h6>
                      </Col>
                    </Row>
                  </Card>
                  <CardTitle
                    tag="h6"
                    className="text-center mt-4"
                    style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                  >
                    Warranty Terms & Conditions
                  </CardTitle>
                  <Divider className="divider" />
                  <h5
                    style={{
                      fontSize: '16px',
                      fontStyle: 'Montserrat',
                      fontWeight: 500,
                      color: '#00000'
                    }}
                  >
                    Limited Guarantee
                  </h5>
                  <h6 style={{ fontSize: '14px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    Terms and conditions
                  </h6>
                </Col>
              </Row>
            </Card>
          </Box>
        </CardBody>
      </Card>
    </>
  );
}
