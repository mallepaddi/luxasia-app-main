/* eslint-disable no-debugger */
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {
  Card,
  CardTitle,
  CardText,
  Row,
  Col,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  FormFeedback,
  Spinner,
  // Alert,
  Button
} from 'reactstrap';
import { useHistory } from 'react-router-dom';
// import Select from 'react-select';
// import clsNames from 'classnames';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import { useFormik } from 'formik';
import { object } from 'yup';
import Swal from 'sweetalert2';
import {
  getProductDropdown,
  getWarrentyDeatils
} from '@redux/action-creators/producr-registration';

import bannerBg from '../../assets/Rectangle-16.png';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true
});

// const numOptions = [
//   {
//     label: 'Warranty Id',
//     value: 'warrantyId'
//   },
//   {
//     label: 'Serial Number',
//     value: 'serialNumber'
//   }
// ];

const validationSchema = object().shape({
  // productId: object().shape({ value: string().trim().required('role is a required field') })
});

const WarrantyStatus = ({
  fetchProductDropdown,
  // productDropdown,
  // isLoading,
  fetchWarrantyDetails
}) => {
  const history = useHistory();

  // const [serialNum, setSerialNum] = React.useState();
  // const [errorMessage, setErrorMessage] = React.useState('');

  const getInitialValues = () => {
    return {
      // productId: { label: '', value: '' }
    };
  };

  const redirect = () => {
    history.push('/check-product-warranty-info');
  };

  const onSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);

    try {
      await fetchWarrantyDetails({
        // productId: values?.productId?.value,
        serialNumber: values?.serialNumber
      });
      redirect();
    } catch ({ data }) {
      // setErrorMessage(data);
      Toast.fire({
        icon: 'error',
        title: `${data}`
      });
    } finally {
      setSubmitting(false);
    }
  };

  const {
    getFieldProps,
    touched,
    errors,
    handleSubmit,
    isSubmitting
    // setFieldValue
  } = useFormik({
    initialValues: getInitialValues(),
    enableReinitialize: true,
    validationSchema,
    onSubmit
  });

  const init = async () => {
    try {
      await fetchProductDropdown();
    } catch (error) {
      window.console.error(error);
    }
  };

  useEffect(() => {
    init();
    // return () => resetData();
    return () => {};
  }, []);

  // const mapProductDropdownOptions = () => {
  //   return productDropdown.map((item) => ({ label: item.key, value: item.value }));
  // };

  // const handleNumbers = (item) => {
  //   window.console.log(item);
  //   setSerialNum(item.value);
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
                Check Warranty Status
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
            <Row className="align-items-center justify-content-center mt-4">
              <Col xs="12" lg="6" md="6">
                <Form onSubmit={handleSubmit}>
                  <CardTitle
                    tag="h6"
                    className="text-center"
                    style={{ fontWeight: 600, fontSize: '22px', fontFamily: 'Montserrat' }}
                  >
                    Check Warranty Status
                  </CardTitle>
                  <Divider className="divider" />
                  <Row className="justify-content-center d-flex">
                    <Col xs="12" lg="8" md="8">
                      {/* <FormGroup className="mb-3">
                        <Label
                          style={{
                            color: '#61615F',
                            fontWeight: 900,
                            fontSize: '13px',
                            fontFamily: 'Montserrat'
                          }}
                          className="me-sm-2"
                          for="examplePassword"
                        >
                          Enter the product serial number or warranty card number to verify the
                          warranty period and registered product details.
                        </Label>

                        <Select
                          id="serialNo"
                          name="serialNo"
                          className={clsNames('react-select text-capitalize', {
                            invalid: !!touched.serialNo?.value && !!errors.serialNo?.value
                          })}
                          classNamePrefix="react-select"
                          onChange={(item) => handleNumbers(item)}
                          components={{
                            IndicatorSeparator: () => null
                          }}
                          value={values.serialNo}
                          options={numOptions}
                          // isDisabled={isLoading}
                          placeholder="Serial number or Warranty number"
                        />
                        {touched.serialNo?.value && errors.serialNo?.value ? (
                          <small className="text-capitalize text-danger">
                            {errors.serialNo?.value}
                          </small>
                        ) : null}
                      </FormGroup> */}

                      {/* {serialNum === 'warrantyId' ? (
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
                            Warranty Id *
                          </Label>
                          <Input
                            type="text"
                            id="warrantyId"
                            name="warrantyId"
                            placeholder="Enter Warranty Id"
                            {...getFieldProps('warrantyId')}
                            invalid={!!touched.warrantyId && !!errors.warrantyId}
                          />
                          {touched.warrantyId && errors.warrantyId ? (
                            <FormFeedback className="text-capitalize">
                              {errors.warrantyId}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      ) : (
                        ''
                      )} */}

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
                          Enter the product serial number to verify the warranty period and
                          registered product details.
                          <p
                            style={{
                              color: '#61615F',
                              fontWeight: 900,
                              fontSize: '16px',
                              fontFamily: 'Montserrat',
                              marginBotton: '0px',
                              marginTop: '10px'
                            }}
                          >
                            Serial Number *
                          </p>
                        </Label>
                        <Input
                          type="text"
                          id="serialNumber"
                          name="serialNumber"
                          placeholder="Enter Serial Number"
                          {...getFieldProps('serialNumber')}
                          invalid={!!touched.serialNumber && !!errors.serialNumber}
                        />
                        {touched.serialNumber && errors.serialNumber ? (
                          <FormFeedback className="text-capitalize">
                            {errors.warrantyId}
                          </FormFeedback>
                        ) : null}
                      </FormGroup>

                      <Button
                        className="mt-4 rounded-pill"
                        style={{ color: '#fff', backgroundColor: '#347A89' }}
                        block
                        disabled={isSubmitting}
                        type="submit"
                        onClick={() => {
                          handleSubmit();
                        }}
                      >
                        {isSubmitting ? <Spinner size="sm" color="white" /> : 'Check'}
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
          </Box>
        </CardBody>
      </Card>
    </>
  );
};

WarrantyStatus.propTypes = {
  fetchProductDropdown: PropTypes.func,
  fetchWarrantyDetails: PropTypes.func,
  isLoading: PropTypes.bool,
  productDropdown: PropTypes.instanceOf(Array)
};

WarrantyStatus.defaultProps = {
  fetchProductDropdown: () => {},
  fetchWarrantyDetails: () => {},
  isLoading: true,
  productDropdown: []
};

const mapStateToProps = ({ productRegReducer }) => ({
  isLoading: productRegReducer.isLoading,
  productDropdown: productRegReducer.productDropdown
  // warrentyDetails: productRegReducer.warrentyDetails
});

const mapDispatchToProps = {
  fetchProductDropdown: getProductDropdown,
  fetchWarrantyDetails: getWarrentyDeatils
};

export default connect(mapStateToProps, mapDispatchToProps)(WarrantyStatus);
