import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Card, CardBody, CardTitle, Row, Col, CardText, Form, Spinner } from 'reactstrap';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import moment from 'moment';

import bannerBg from '../../assets/Rectangle-18.png';

function CheckProductWarranty({ warrentyList, isLoading }) {
  window.console.log(warrentyList, isLoading);
  return (
    <>
      <Card>
        <Row className="productwarrentybannermargins">
          <Col
            xs="12"
            lg="8"
            md="8"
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
          <Col xs="12" lg="4" md="4" className="px-0">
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
              <Col xs="12" lg="6" md="6">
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
              className="mt-2 termsCard"
              style={{ backgroundColor: '#E5E5E5', marginLeft: '170px', marginRight: '170px' }}
            >
              <Row className="justify-content-center mt-5 mb-5">
                <Col xs="12" lg="7" md="6">
                  <Card className="py-3">
                    {isLoading ? (
                      <Spinner />
                    ) : (
                      <>
                        <Row className="justify-content-center mt-3 ">
                          <Col xs="12" lg="5" md="5">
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
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              {warrentyList ? warrentyList?.productName : ''}
                            </h6>
                          </Col>
                        </Row>
                        <Row className="justify-content-center ">
                          <Col xs="12" lg="5" md="5">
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
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              {warrentyList ? warrentyList?.productSerialNumber : ''}
                            </h6>
                          </Col>
                        </Row>
                        <Row className="justify-content-center ">
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              Warranty Months
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              {warrentyList ? warrentyList?.warrantyMonths : ''}
                            </h6>
                          </Col>
                        </Row>
                        <Row className="justify-content-center ">
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              Registered date
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              {warrentyList ? warrentyList?.registeredDate : ''}
                            </h6>
                          </Col>
                        </Row>
                        <Row className="justify-content-center ">
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              Warranty Ends Date
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '20px'
                              }}
                            >
                              {warrentyList
                                ? moment(warrentyList?.warrantyEndsDate).format('DD-MM-YYYY')
                                : ''}
                            </h6>
                          </Col>
                        </Row>
                      </>
                    )}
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
                      fontSize: '17px',
                      fontStyle: 'Montserrat',
                      fontWeight: 600,
                      color: '#00000'
                    }}
                  >
                    Limited Guarantee
                  </h5>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    Terms and conditions of the Dyson limited guarantee
                  </h6>
                  <h5
                    style={{
                      fontSize: '17px',
                      fontStyle: 'Montserrat',
                      fontWeight: 600,
                      color: '#00000'
                    }}
                  >
                    Warranty period
                  </h5>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    -2 years for fans, purifiers, cord-free vacuum cleaner and hair-care products
                    i.e. hair-dryer, hair-styler and hair-straightener.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    -5 years for corded vacuum cleaner and lighting.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    -6 months for all product categories purchased as display machine or grade B.
                  </h6>
                  <h5
                    style={{
                      fontSize: '17px',
                      fontStyle: 'Montserrat',
                      fontWeight: 600,
                      color: '#00000'
                    }}
                  >
                    What is covered
                  </h5>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • The repair or replacement of your Dyson machine (at Dyson’s discretion) if it
                    is found to be defective due to faulty materials, workmanship or function within
                    two or five years (depends on product type as explained above) of purchase or
                    delivery (if any part is no longer available or out of manufacture, Dyson will
                    replace it with a functional replacement part).
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • This guarantee will only be valid if the machine is used in the country in
                    which it was sold.
                  </h6>
                  <h5
                    style={{
                      fontSize: '17px',
                      fontStyle: 'Montserrat',
                      fontWeight: 600,
                      color: '#00000'
                    }}
                  >
                    What is not covered
                  </h5>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    Dyson does not guarantee the repair or replacement of a machine where a defect
                    is the result of:
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Damage caused by not carrying out the recommended machine maintenance.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Accidental damage, faults caused by negligent use or care, misuse, neglect,
                    careless operation or handling of the machine which is not in accordance with
                    the Dyson User manual.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Use of the machine for anything other than normal domestic household purposes.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Use of parts not assembled or installed in accordance with the instructions of
                    Dyson.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Use of parts and accessories which are not genuine Dyson components.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Faulty installation (except where installed by Dyson).
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Repairs or alterations carried out by parties other than Dyson or its
                    authorised agents.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Blockages – refer to the Dyson User manual for details on how to look for and
                    clear blockages.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Normal wear and tear (e.g. fuse, brush bar, filter, etc.).
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Use of the machine on rubble, ash, plaster.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Reduction in battery discharge time due to battery age or use (where
                    applicable).
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    If you are in any doubt as to what is covered by your guarantee, please contact
                    Dyson.
                  </h6>
                  <h5
                    style={{
                      fontSize: '17px',
                      fontStyle: 'Montserrat',
                      fontWeight: 600,
                      color: '#00000'
                    }}
                  >
                    Summary of cover
                  </h5>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • The guarantee becomes effective from the date of purchase (or the date of
                    delivery if this is later).
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • You must provide proof of (both the original and any subsequent)
                    purchase/delivery before any work can be carried out on your Dyson machine.
                    Without this proof, any work carried out will be chargeable. Keep your receipt
                    or delivery note.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • All work will be carried out by Dyson or its authorised agents.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • Any parts which are replaced by Dyson will become the property of Dyson.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • The repair or replacement of your Dyson machine under guarantee will not
                    extend the period of guarantee.
                  </h6>
                  <h6 style={{ fontSize: '15px', fontStyle: 'Montserrat', fontWeight: 400 }}>
                    • The guarantee provides benefits which are additional to and do not affect your
                    statutory rights as a consumer.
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

CheckProductWarranty.propTypes = {
  isLoading: PropTypes.bool,
  warrentyList: PropTypes.instanceOf(Object)
};

CheckProductWarranty.defaultProps = {
  isLoading: true,
  warrentyList: {}
};

const mapStateToProps = ({ productRegReducer }) => ({
  isLoading: productRegReducer.isLoading,
  warrentyList: productRegReducer.warrentyList
});

export default connect(mapStateToProps, null)(CheckProductWarranty);
