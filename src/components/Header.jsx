import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Toolbar,
  Typography
} from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

function Header({ cartCount = 0 }) {
  const getButtonVariant = ({ isActive }) => (isActive ? 'contained' : 'text');

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1f2937' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', py: 1 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 700,
                letterSpacing: '0.5px'
              }}
            >
              WoodSpace
            </Typography>
            <Typography variant="body2" sx={{ color: '#d1d5db' }}>
              Шкафы-купе и гардеробные системы
            </Typography>
          </Box>

          <Button
            component={NavLink}
            to="/"
            end
            color="inherit"
            variant={getButtonVariant}
          >
            Главная
          </Button>
          <Button
            component={NavLink}
            to="/catalog"
            color="inherit"
            variant={getButtonVariant}
          >
            Каталог
          </Button>
          <Button
            component={NavLink}
            to="/order"
            color="inherit"
            variant={getButtonVariant}
          >
            Заявка
          </Button>
          <Button
            component={NavLink}
            to="/cart"
            color="inherit"
            variant={getButtonVariant}
            startIcon={
              <Badge badgeContent={cartCount} color="primary">
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Корзина
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;