/* eslint-disable react/jsx-one-expression-per-line */
/* eslint-disable react/jsx-no-target-blank */
/* eslint-disable no-debugger */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {
  Card,
  CardTitle,
  CardText,
  Row,
  Col,
  CardBody,
  Input,
  FormGroup,
  Label,
  Form,
  Button,
  CustomInput,
  // Container,
  Spinner,
  FormFeedback
  // Alert
} from 'reactstrap';
import moment from 'moment';
import Select from 'react-select';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Divider from '@mui/material/Divider';
import clsNames from 'classnames';
import { useFormik } from 'formik';
import { object, string } from 'yup';
import { useHistory } from 'react-router-dom';
import { IoIosCheckmarkCircleOutline } from 'react-icons/io';
import Swal from 'sweetalert2';
import {
  getProductDropdown,
  addProductDropdown,
  getStoreDataDropdown,
  putProductDropdown
} from '@redux/action-creators/producr-registration';

import bannerBg from '../../assets/bannerBg.png';
// import CHECKMARK from '../../assets/checkmark.svg';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
});

const validationSchema = object().shape({
  serialNumber: string().trim().required('This is a required field'),
  productId: object().shape({ value: string().trim().required('This is a required field') }),
  customerName: string().trim().required('This is a required field'),
  dateOfPurchase: string().trim().required('This is a required field'),
  emailId: string().email().trim().required('This is a required field'),
  storeName: object().shape({ value: string().trim().required('This is a required field') })
});

function WarrantyRegistration({
  fetchProductDropdown,
  productDropdown,
  isLoading,
  storeDropdown,
  fetchStoreDropDown,
  postProductDropdown,
  // regDetails,
  UpdateProduct,
  warrentyDetails
}) {
  const [value, setValue] = React.useState('1');
  const [errorMessage, setErrorMessage] = useState('');
  const history = useHistory();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const nxtTab = () => {
    setValue('3');
  };

  const getInitialValues = () => {
    return {
      productId: { label: '', value: '' },
      serialNumber: '',
      customerName: '',
      storeName: { label: '', value: '' },
      dateOfPurchase: '',
      emailId: '',
      phoneNumber: ''
    };
  };

  const onSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    window.console.log(values);
    const payload = {
      customerName: values?.customerName,
      dateOfPurchase: moment(values?.dateOfPurchase).format('DD-MM-YYYY'),
      emailId: values?.emailId,
      phoneNumber: values?.phoneNumber,
      store: {
        storeId: values?.storeName?.value
      },
      product: {
        productId: values?.productId?.value
      },
      serialNumber: {
        productSerialNumber: values?.serialNumber
      }
    };
    window.console.log(payload);
    try {
      await UpdateProduct(payload);
      nxtTab();
    } catch ({ message }) {
      window.console.error(message);
      Toast.fire({
        icon: 'error',
        title: `${message}`
      });
    } finally {
      setSubmitting(false);
    }
  };

  const {
    getFieldProps,
    values,
    touched,
    errors,
    handleSubmit,
    isSubmitting,
    setFieldValue
  } = useFormik({
    initialValues: getInitialValues(),
    enableReinitialize: true,
    validationSchema,
    onSubmit
  });

  const init = async () => {
    try {
      await fetchProductDropdown();
      await fetchStoreDropDown();
    } catch (error) {
      window.console.error(error);
    }
  };

  useEffect(() => {
    init();
    // return () => resetData();
    return () => {};
  }, []);

  const mapProductDropdownOptions = () => {
    return productDropdown.map((item) => ({ label: item.key, value: item.value }));
  };

  const mapStoreDropdownOptions = () => {
    return storeDropdown.map((item) => ({ label: item.key, value: item.value }));
  };

  const warrentyRegSubmit = async () => {
    const payload = {
      product: {
        productId: values?.productId?.value
      },
      serialNumber: {
        productSerialNumber: values?.serialNumber
      }
    };
    try {
      if (values?.serialNumber && values?.productId?.value) {
        await postProductDropdown(payload);
        setValue('2');
      }
    } catch ({ message }) {
      window.console.error(message);
      setErrorMessage(message);

      Toast.fire({
        icon: 'error',
        title: `${message}`
      });
    }
  };

  const redirect = () => {
    history.push('/check-product-warranty-status');
  };

  window.console.log(errorMessage);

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
                New Product Warranty Registration
              </CardTitle>
              <CardText
                tag="h6"
                className="text-white text-center"
                style={{ fontWeight: 400, fontSize: '18 px', fontFamily: 'Montserrat' }}
              >
                Register a new product to receive product care services from us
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
            <TabContext value={value}>
              <Box
                sx={{
                  borderBottom: 3,
                  borderColor: 'divider',
                  width: '80%',
                  marginLeft: '130px',
                  marginRight: '130px'
                }}
                className="tabBox"
                // style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <TabList
                  onChange={handleChange}
                  className="MUITabs"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Tab
                    className="MUITabs"
                    style={{ fontWeight: 900, fontSize: '17px', fontFamily: 'Montserrat' }}
                    label="01 Choose Product Brand"
                    value="1"
                  />
                  <Tab
                    className="MUITabs"
                    style={{ fontWeight: 900, fontSize: '17px', fontFamily: 'Montserrat' }}
                    label="02 Fill in details"
                    value="2"
                    disabled={!values?.serialNumber || errorMessage}
                  />
                  <Tab
                    className="MUITabs"
                    style={{ fontWeight: 900, fontSize: '17px', fontFamily: 'Montserrat' }}
                    label="03 Registration Success"
                    value="3"
                    disabled={!warrentyDetails?.length}
                  />
                </TabList>
              </Box>
              <TabPanel value="1">
                <Row className="align-items-center justify-content-center mt-4">
                  <Col xs=" 12" md="6" lg="6">
                    <Form onSubmit={handleSubmit}>
                      <CardTitle
                        tag="h6"
                        className="text-center"
                        style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                      >
                        Select the desired Dyson brand warranty registration
                      </CardTitle>
                      <Divider className="divider" />
                      <Row className="justify-content-center d-flex">
                        <Col xs="12" lg="8" md="8">
                          <FormGroup>
                            <Label
                              for="exampleSelect"
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                            >
                              Product Name *
                            </Label>

                            <Select
                              className={clsNames('react-select text-capitalize', {
                                invalid: !!touched.productId?.value && !!errors.productId?.value
                              })}
                              classNamePrefix="react-select"
                              id="productId"
                              name="productId"
                              placeholder="Select Product Name"
                              onChange={(item) => setFieldValue('productId', item)}
                              components={{
                                IndicatorSeparator: () => null
                              }}
                              value={values.productId}
                              options={mapProductDropdownOptions()}
                              // isDisabled={isLoading}
                            />
                            {touched.productId?.value && errors.productId?.value ? (
                              <small className="text-capitalize text-danger">
                                {errors.productId?.value}
                              </small>
                            ) : null}
                          </FormGroup>
                          <FormGroup className="mb-5">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Product Serial Number *
                            </Label>
                            <Input
                              required
                              type="text"
                              id="serialNumber"
                              name="serialNumber"
                              placeholder="Enter Product Serial Number"
                              {...getFieldProps('serialNumber')}
                              invalid={!!touched.serialNumber && !!errors.serialNumber}
                            />
                            {touched.serialNumber && errors.serialNumber ? (
                              <FormFeedback className="text-capitalize">
                                {errors.serialNumber}
                              </FormFeedback>
                            ) : null}
                          </FormGroup>
                          {/* <Button
                            className="mt-4 rounded-pill"
                            style={{ color: '#fff', backgroundColor: '#347A89' }}
                            block
                            onClick={() => setValue('2')}
                          >
                            Submit
                          </Button> */}

                          <Button
                            className="mt-4 rounded-pill"
                            style={{ color: '#fff', backgroundColor: '#347A89' }}
                            block
                            // disabled={!values?.serialNumber || !values?.productId}
                            // type="button"
                            onClick={() => {
                              warrentyRegSubmit();
                            }}
                          >
                            {isSubmitting ? <Spinner size="sm" color="white" /> : 'Submit'}
                          </Button>
                        </Col>
                      </Row>
                    </Form>
                  </Col>
                </Row>
              </TabPanel>
              <TabPanel value="2">
                {' '}
                <Row className="align-items-center justify-content-center mt-4">
                  <Col xs="12" lg="6" md="6">
                    <Form onSubmit={handleSubmit}>
                      <CardTitle
                        tag="h6"
                        className="text-center"
                        style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                      >
                        Enter customer details
                      </CardTitle>
                      <Divider className="divider" />
                      <Row className="justify-content-center d-flex">
                        <Col xs="12" lg="8" md="8">
                          <FormGroup className="mb-4">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Name of the Customer *
                            </Label>
                            <Input
                              type="text"
                              id="customerName"
                              name="customerName"
                              placeholder="Enter Customer Name"
                              {...getFieldProps('customerName')}
                              invalid={!!touched.customerName && !!errors.customerName}
                            />
                            {touched.customerName && errors.customerName ? (
                              <FormFeedback className="text-capitalize">
                                {errors.customerName}
                              </FormFeedback>
                            ) : null}
                          </FormGroup>
                          <FormGroup className="mb-4">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Email Address *
                            </Label>
                            <Input
                              type="text"
                              id="emailId"
                              name="emailId"
                              placeholder="Enter Customer Email Id"
                              {...getFieldProps('emailId')}
                              invalid={!!touched.emailId && !!errors.emailId}
                            />
                            {touched.emailId && errors.emailId ? (
                              <FormFeedback className="text-capitalize">
                                {errors.emailId}
                              </FormFeedback>
                            ) : null}
                          </FormGroup>
                          <FormGroup className="mb-4">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Phone Number
                            </Label>
                            <Input
                              type="number"
                              id="phoneNumber"
                              name="phoneNumber"
                              placeholder="Enter Customer Phone Number"
                              {...getFieldProps('phoneNumber')}
                              invalid={!!touched.phoneNumber && !!errors.phoneNumber}
                            />
                            {touched.phoneNumber && errors.phoneNumber ? (
                              <FormFeedback className="text-capitalize">
                                {errors.phoneNumber}
                              </FormFeedback>
                            ) : null}
                          </FormGroup>
                          <FormGroup className="mb-4">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Date of Purchase *
                            </Label>
                            <Input
                              type="date"
                              id="dateOfPurchase"
                              name="dateOfPurchase"
                              max={moment().format('YYYY-MM-DD')}
                              placeholder="Enter DateOfPurchase"
                              {...getFieldProps('dateOfPurchase')}
                              invalid={!!touched.dateOfPurchase && !!errors.dateOfPurchase}
                            />
                            {touched.dateOfPurchase && errors.dateOfPurchase ? (
                              <FormFeedback className="text-capitalize">
                                {errors.dateOfPurchase}
                              </FormFeedback>
                            ) : null}
                          </FormGroup>
                          <FormGroup className="mb-4">
                            <Label
                              style={{
                                color: '#61615F',
                                fontWeight: 900,
                                fontSize: '16px',
                                fontFamily: 'Montserrat'
                              }}
                              className="me-sm-2"
                              for="examplePassword"
                            >
                              Store Name *
                            </Label>
                            <Select
                              className={clsNames('react-select text-capitalize', {
                                invalid: !!touched.productId?.value && !!errors.productId?.value
                              })}
                              classNamePrefix="react-select"
                              id="storeName"
                              name="storeName"
                              placeholder="Select Store Name"
                              onChange={(item) => setFieldValue('storeName', item)}
                              components={{
                                IndicatorSeparator: () => null
                              }}
                              styles={{
                                container: (base) => ({ ...base, zIndex: 4 })
                              }}
                              value={values.storeName}
                              options={mapStoreDropdownOptions()}
                              isDisabled={isLoading}
                            />
                            {touched.storeName?.value && errors.storeName?.value ? (
                              <small className="text-capitalize text-danger">
                                {errors.storeName?.value}
                              </small>
                            ) : null}
                          </FormGroup>
                          <CustomInput
                            style={{ fontWeight: 400, fontSize: '16px', fontFamily: 'Montserrat' }}
                            type="checkbox"
                            id="exampleCustomCheckbox"
                            label="I understand and expressly consent that any personal data which I have provided may be processed by LUXASIA Group for marketing purposes and for purposes specified in LUXASIA's Privacy Policy."
                          />
                          <span className="ml-4">
                            See
                            <a href="https://www.luxasia.com/privacy/" target="_blank">
                              {' '}
                              luxasia privacy policy
                            </a>{' '}
                            for more details.
                          </span>
                          {/* 
                          <Button
                            className="mt-4 rounded-pill"
                            style={{ color: '#fff', backgroundColor: '#347A89' }}
                            block
                            onClick={() => setValue('2')}
                          >
                            Submit
                          </Button> */}
                          <Button
                            className="mt-4 rounded-pill"
                            style={{ color: '#fff', backgroundColor: '#347A89' }}
                            block
                            disabled={isSubmitting}
                            // type="button"
                            onClick={() => {
                              handleSubmit();
                            }}
                          >
                            {isSubmitting ? <Spinner size="sm" color="white" /> : 'Submit'}
                          </Button>
                        </Col>
                      </Row>
                      {/* {errorMessage !== '' ? (
                        <Alert
                          color="danger"
                          className="mt-3"
                          isOpen={!!errorMessage}
                          toggle={() => setErrorMessage(null)}
                        >
                          {errorMessage}
                        </Alert>
                      ) : (
                        ''
                      )} */}
                    </Form>
                  </Col>
                </Row>
              </TabPanel>
              <TabPanel value="3">
                <Card
                  style={{
                    backgroundColor: '#E5E5E5',
                    padding: '3rem'
                  }}
                  className="RegCard"
                >
                  {isLoading ? (
                    <Spinner className="justify-content-center d-flex text-center" />
                  ) : (
                    <Row className="align-items-center">
                      <Col xs="12" lg="7" md="7">
                        <Row>
                          <Col xs="12" lg="5" md="5">
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText tabThereeFirstHeading"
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
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails ? warrentyDetails?.product?.productName : '-'}
                            </h6>
                          </Col>
                        </Row>
                        <Row>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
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
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails
                                ? warrentyDetails?.serialNumber?.productSerialNumber
                                : '-'}
                            </h6>
                          </Col>
                        </Row>

                        <Row>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              Name of the customer
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails ? warrentyDetails?.customerName : '-'}
                            </h6>
                          </Col>
                        </Row>
                        <Row>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              Email Address
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails ? warrentyDetails?.emailId : '-'}
                            </h6>
                          </Col>
                        </Row>
                        <Row>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              Date of purchase
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '30px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails ? warrentyDetails?.dateOfPurchase : '-'}
                            </h6>
                          </Col>
                        </Row>
                        <Row>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#61615F',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '100px'
                              }}
                              className="tabThereeText"
                            >
                              Store name
                            </h6>
                          </Col>
                          <Col xs="12" lg="5" md="5">
                            {' '}
                            <h6
                              style={{
                                fontWeight: 500,
                                color: '#000000',
                                fontSize: '16px',
                                fontfamily: 'Lato',
                                marginBottom: '100px'
                              }}
                              className="tabThereeText"
                            >
                              {warrentyDetails ? warrentyDetails?.store?.storeName : '-'}
                            </h6>
                          </Col>
                        </Row>
                      </Col>
                    </Row>
                  )}
                </Card>
                <div className="d-flex">
                  <Card className="successCard p-2">
                    <CardBody>
                      <Row className="text-center mt-5">
                        <Col>
                          {/* <img
                            src={CHECKMARK}
                            height="50"
                            width="50"
                            style={{ color: '#347A89' }}
                            alt="ICON"
                          /> */}
                          <IoIosCheckmarkCircleOutline color="#347A89" size="4rem" />
                        </Col>
                      </Row>
                      <Row className="text-center mt-3">
                        <Col>
                          <h6
                            style={{
                              fontFamily: 'Montserrat',
                              fontWeight: 600,
                              fontSize: '26px',
                              color: '#347A89'
                            }}
                          >
                            Your Warranty is Successfully Registered
                          </h6>
                        </Col>
                      </Row>
                      <Row className="text-center">
                        <Col>
                          <Button
                            className="mt-4 rounded-pill"
                            style={{
                              color: '#fff',
                              backgroundColor: '#347A89',
                              paddingLeft: '35px',
                              paddingRight: '35px',
                              paddingBottom: '7px',
                              paddingTop: '7px'
                            }}
                            onClick={() => redirect()}
                          >
                            {' '}
                            Check your warranty
                          </Button>
                        </Col>
                      </Row>
                    </CardBody>
                  </Card>
                </div>
              </TabPanel>
            </TabContext>
          </Box>
        </CardBody>
      </Card>
    </>
  );
}

WarrantyRegistration.propTypes = {
  fetchProductDropdown: PropTypes.func,
  postProductDropdown: PropTypes.func,
  fetchStoreDropDown: PropTypes.func,
  isLoading: PropTypes.bool,
  productDropdown: PropTypes.instanceOf(Array),
  storeDropdown: PropTypes.instanceOf(Array),
  regDetails: PropTypes.instanceOf(Object),
  UpdateProduct: PropTypes.func,
  warrentyDetails: PropTypes.instanceOf(Object)
};

WarrantyRegistration.defaultProps = {
  fetchProductDropdown: () => {},
  postProductDropdown: () => {},
  fetchStoreDropDown: () => {},
  isLoading: true,
  productDropdown: [],
  storeDropdown: [],
  regDetails: {},
  UpdateProduct: () => {},
  warrentyDetails: {}
};

const mapStateToProps = ({ productRegReducer }) => ({
  isLoading: productRegReducer.isLoading,
  productDropdown: productRegReducer.productDropdown,
  storeDropdown: productRegReducer.storeDropdown,
  regDetails: productRegReducer.regDetails,
  warrentyDetails: productRegReducer.warrentyDetails
});

const mapDispatchToProps = {
  fetchProductDropdown: getProductDropdown,
  postProductDropdown: addProductDropdown,
  fetchStoreDropDown: getStoreDataDropdown,
  UpdateProduct: putProductDropdown
};

export default connect(mapStateToProps, mapDispatchToProps)(WarrantyRegistration);
