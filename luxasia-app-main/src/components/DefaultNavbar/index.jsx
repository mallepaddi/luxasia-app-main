import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Container,
  Row,
  Col
} from 'reactstrap';
import { NavLink as Link } from 'react-router-dom';
import { AiOutlineMenu } from 'react-icons/ai';
import styled from 'styled-components';
import LOGO from '../../assets/logo.svg';
import LINE from '../../assets/Line.svg';
import Warranty from '../../assets/Warranty.svg';

const MobileMenu = styled(Container)`
  position: absolute;
  top: 0;
  left: 0;
  background: #fff;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
`;

const DefaultNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="align-items-center">
      <Navbar color="faded" expand="md" className="navbar">
        <NavbarBrand tag={Link} to="/" className="navbar-brand">
          <img src={LOGO} alt="LOGO" className="mainLogo" />
          <img src={LINE} alt="LINE" className="ml-2" />
          <img src={Warranty} alt="Warranty" className="ml-2 mt-1 warrantyLogo" />
        </NavbarBrand>
        <NavbarToggler onClick={toggle} className="navbar-togglar">
          <AiOutlineMenu />
        </NavbarToggler>
        <Collapse isOpen={isOpen} navbar>
          <Nav className="mr-auto" navbar>
            <NavItem className="mr-3 navText" style={{ marginLeft: '100px' }}>
              <NavLink className="navLinkColor" href="/">
                Home
              </NavLink>
            </NavItem>
            <UncontrolledDropdown nav inNavbar className="mr-3 navText">
              <DropdownToggle className="navLinkColor" nav caret>
                Online Warranty
              </DropdownToggle>
              <DropdownMenu right>
                <DropdownItem className="dropDownItem">
                  <NavItem className="navText">
                    <NavLink className="navLinkColor" href="/product-warranty-registration">
                      Register
                    </NavLink>
                  </NavItem>
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem className="dropDownItem">
                  <NavItem className="navText">
                    <NavLink className="navLinkColor" href="/check-product-warranty-status">
                      Check
                    </NavLink>
                  </NavItem>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
            <NavItem className="navText">
              <NavLink className="navLinkColor" href="/faq">
                FAQ
              </NavLink>
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
      {isOpen ? (
        <MobileMenu>
          <Row className="justify-content-end my-3">
            <Col className="col-auto">
              <button type="button" className="close" aria-label="Close" onClick={toggle}>
                <span aria-hidden="true">&times;</span>
              </button>
            </Col>
          </Row>
          <Nav vertical>
            <NavItem className="mr-3 navText">
              <NavLink className="navLinkColor" href="/">
                Home
              </NavLink>
            </NavItem>
            <DropdownItem divider />
            <UncontrolledDropdown nav inNavbar className="mr-3 navText">
              <DropdownToggle className="navLinkColor" nav caret>
                Online Warranty
              </DropdownToggle>
              <DropdownMenu right>
                <DropdownItem>
                  <NavItem className="navText">
                    <NavLink className="navLinkColor" href="/product-warranty-registration">
                      Register
                    </NavLink>
                  </NavItem>
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem>
                  <NavItem className="navText">
                    <NavLink className="navLinkColor" href="/check-product-warranty-status">
                      Check
                    </NavLink>
                  </NavItem>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
            <DropdownItem divider />
            <NavItem className="navText">
              <NavLink className="navLinkColor" href="/faq">
                FAQ
              </NavLink>
            </NavItem>
            <DropdownItem divider />
          </Nav>
        </MobileMenu>
      ) : null}
    </div>
  );
};

export default DefaultNavbar;
