import React from 'react';
import { Card, CardTitle, Row, Col, CardBody, Form } from 'reactstrap';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel
} from 'react-accessible-accordion';
import 'react-accessible-accordion/dist/fancy-example.css';
import bannerBg from '../../assets/Rectangle-17.png';

export default function FAQ() {
  // const [collapse, setCollapse] = useState(false);

  // const toggle = (e) => {
  //   setCollapse(!collapse);
  //   e.preventDefault();
  // };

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
                Frequently asked questions
              </CardTitle>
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
            <Row className="align-items-center justify-content-center mt-4">
              <Col xs="12" lg="8" md="8">
                <Form>
                  <CardTitle
                    tag="h6"
                    className="text-center"
                    style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                  >
                    FAQ
                  </CardTitle>
                  <Divider className="divider" />
                  <Accordion allowZeroExpanded>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>Warranty Condition</AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          Guarantee for free repair only the products that imported by CMG, for
                          defects caused by factory production or from the company transportation to
                          customers or form normal using conditions and correct according to the
                          manual.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>
                          Where can i bring product / machine to repair ?
                        </AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <b>CMG product/ Dyson product: </b>
                        <p>
                          - First name and Last name of product owner - Identification number (for
                          Issuing tax invoice on behalf of the person*or on behalf of company,
                          please provide details on the memo specifically) - Your address for return
                          the product - Mobile number and email address - Provide the product
                          problems damage/ or parts that need the inspection - Warranty card/or
                          receipt (in case the product is under warranty period)
                        </p>
                        <p>
                          Send to: Central Trading Co.Ltd. ATTN: Customer Service Center
                          (Stock-Repair)
                        </p>
                        <p>
                          CMG product / Dyson product: Address no. 3388/25-37 Sirinrat Building,
                          Floor 6th, Rama4 Road, Klong-Ton sub district, Khlong Toei District,
                          Bangkok 10110 1.3 Deposit your product with product shop in department
                          store retailer (Drop point)
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>Where is DYSON Center ?</AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut
                          occaecat consequat est minim minim esse tempor laborum consequat esse
                          adipisicing eu reprehenderit enim.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>
                          Why is my product not guaranteed by the company even though it is
                          registered ?
                        </AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          In ad velit in ex nostrud dolore cupidatat consectetur ea in ut nostrud
                          velit in irure cillum tempor laboris sed adipisicing eu esse duis nulla
                          non.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>
                          Do any evidences need to keep after registeration?
                        </AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          In ad velit in ex nostrud dolore cupidatat consectetur ea in ut nostrud
                          velit in irure cillum tempor laboris sed adipisicing eu esse duis nulla
                          non.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>
                          What harsh truths do you prefer to ignore?
                        </AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut
                          occaecat consequat est minim minim esse tempor laborum consequat esse
                          adipisicing eu reprehenderit enim.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                    <AccordionItem>
                      <AccordionItemHeading className="accordianFontcolor">
                        <AccordionItemButton>
                          How should I do If my Dyson product/machine cannot register?
                        </AccordionItemButton>
                      </AccordionItemHeading>
                      <AccordionItemPanel>
                        <p>
                          In ad velit in ex nostrud dolore cupidatat consectetur ea in ut nostrud
                          velit in irure cillum tempor laboris sed adipisicing eu esse duis nulla
                          non.
                        </p>
                      </AccordionItemPanel>
                    </AccordionItem>
                  </Accordion>
                </Form>
              </Col>
            </Row>
          </Box>
        </CardBody>
      </Card>
    </>
  );
}
