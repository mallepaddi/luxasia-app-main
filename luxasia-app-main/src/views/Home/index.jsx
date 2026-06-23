import React from 'react';
import { Row, Col, Card, CardText } from 'reactstrap';
import { Link } from 'react-router-dom';
import BANNER from '../../assets/homebanner.svg';
import WARRENTY from '../../assets/tick.svg';
import CUSTOMER from '../../assets/customer-support.svg';
import SEARCH from '../../assets/search.svg';
import BRAND from '../../assets/icon-4.png';
import TICKMARK from '../../assets/icon-5.png';
// import CARD from '../../assets/card.svg';
import DYSON from '../../assets/Dyson.svg';
// import LINE from '../../assets/Line.svg';

export default function Home() {
  return (
    <>
      <div className="container">
        <div
          style={{
            backgroundImage: `url(${BANNER})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            alignItems: 'center',
            width: '75%',
            height: 276.11,
            // marginLeft: '10rem'
            justifyContent: 'center',
            marginLeft: '135px',
            marginRight: '135px'
          }}
          className="homeBanner"
        >
          <Row className="justify-content-between d-flex">
            <Col xs={12} md={6} lg={6} className="bannerText " style={{ marginTop: 100 }}>
              Warranty Register
            </Col>
            <Col xs={12} md={6} lg={6} className="bannerText">
              <Row className="justify-content-end d-flex mr-5 bannerIcons">
                <div className="mt-3">
                  <Row>
                    <div className="iconsBackground">
                      <img src={WARRENTY} alt="ICON" />
                    </div>
                    <div className="iconsBackground ml-4">
                      <img className="" src={CUSTOMER} alt="ICON" />
                    </div>
                    <div className="iconsBackground ml-4">
                      <img className="" src={SEARCH} alt="ICON" />
                    </div>
                  </Row>
                </div>
              </Row>
            </Col>
          </Row>
        </div>
        <Row className="text-center">
          <Col>
            <h2 style={{ color: '#000000', fontWeight: 500, fontSize: 30, marginTop: 70 }}>
              {' '}
              Warranty service for Dyson customers
            </h2>
          </Col>
        </Row>
        <Row className="text-center" style={{ marginTop: 30 }}>
          <Col>
            <h3
              style={{
                color: '#828282',
                fontWeight: 400,
                fontSize: 20,
                textAlign: 'center'
              }}
            >
              {' '}
              Register today for our product care service.
            </h3>
            <h3
              style={{
                color: '#828282',
                fontWeight: 400,
                fontSize: 20,
                textAlign: 'center'
              }}
            >
              Check warranty status and special privileges from us.
            </h3>
          </Col>
        </Row>
        <Row className="d-flex justify-content-center mt-5 mb-5">
          <Col xs="12" md="5" lg="5">
            <Card body className="homecards">
              <CardText>
                <Row>
                  <Col xs="4" lg={4} md={4}>
                    <img
                      style={{ color: '#347A89' }}
                      className="brandImgs"
                      src={BRAND}
                      alt="ICON"
                    />
                  </Col>
                  <Col xs="8" lg={8} md={8} className="cardDetails">
                    <h4
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 22,
                        color: '#61615F'
                      }}
                    >
                      New product
                    </h4>
                    <h4
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 22,
                        color: '#61615F'
                      }}
                    >
                      warranty registration
                    </h4>
                    <h6
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 15,
                        color: '#828282'
                      }}
                      className="mt-3"
                    >
                      Register new products to receive product care service from us.
                    </h6>
                  </Col>
                </Row>
              </CardText>
              {/* <Button className="cardButtons">Register</Button> */}
              <Link to="/product-warranty-registration" className="cardButtons">
                Register
              </Link>
            </Card>
          </Col>
          <Col xs="12" md="5" lg="5" className="secondHomeCard">
            <Card body className="homecards">
              <CardText>
                <Row>
                  <Col xs="4" lg={4} md={4}>
                    <img
                      style={{ color: '#347A89' }}
                      className="brandImgs"
                      src={TICKMARK}
                      alt="ICON"
                    />
                  </Col>
                  <Col xs="8" lg={8} md={8}>
                    <h4
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 22,
                        color: '#61615F'
                      }}
                    >
                      Check product
                    </h4>
                    <h4
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 22,
                        color: '#61615F'
                      }}
                    >
                      warranty status
                    </h4>
                    <h6
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 400,
                        fontSize: 15,
                        color: '#828282'
                      }}
                      className="mt-3"
                    >
                      Check the status and warranty period of the product.
                    </h6>
                  </Col>
                </Row>
              </CardText>
              {/* <Button className="cardButtons">Check</Button> */}
              <Link to="/check-product-warranty-status" className="cardButtons secondCardButton">
                Check
              </Link>
            </Card>
          </Col>
        </Row>
        <div
          style={{
            // backgroundImage: `url(${CARD})`,
            width: '60%',
            height: 119.94,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            alignItems: 'center',
            marginTop: '5rem',
            marginBottom: '3rem',
            marginLeft: '225px',
            marginRight: '225px',
            backgroundColor: '#000000'
          }}
          className="footerBanner"
        >
          <Row className="justify-content-between d-flex fotterCard">
            <Col xs="4" md="4" lg="4">
              <img className="" src={DYSON} alt="ICON" />
            </Col>
            <Col xs="12" md="8" lg="8" className="dysonText">
              <h6 style={{ fontStyle: 'normal', fontWeight: 400, fontSize: 16, color: '#fff' }}>
                DYSON CUSTOMER SERVICE CENTER WILL BE CLOSED ON THE
                <b> 6TH, 13TH AND 14TH OF APRIL , 2022 </b>
                DUE TO PUBLIC HOLIDAYS.
              </h6>
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
}
