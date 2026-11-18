import { createTheme, responsiveFontSizes, ThemeOptions } from '@mui/material/styles';

export const getCustomTheme = (mode: 'dark' | 'light' = 'light') => {
  const themeOptions: ThemeOptions = {
    palette: {
      mode: 'light',
      primary: {
        main: '#D02020', // Bauhaus Red
        light: '#e54545',
        dark: '#a81414',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#1040C0', // Bauhaus Blue
        light: '#2d5be3',
        dark: '#0a2b87',
        contrastText: '#ffffff',
      },
      warning: {
        main: '#F0C020', // Bauhaus Yellow
        contrastText: '#121212',
      },
      background: {
        default: '#F0F0F0',
        paper: '#ffffff',
      },
      text: {
        primary: '#121212',
        secondary: '#333333',
      },
      divider: '#121212',
    },
    typography: {
      fontFamily: ['var(--font-body)', 'Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'].join(','),
      h1: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '-0.03em',
      },
      h2: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '-0.025em',
      },
      h3: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '-0.02em',
      },
      h4: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '-0.015em',
      },
      h5: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '-0.01em',
      },
      h6: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      subtitle1: {
        fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
        fontWeight: 600,
        lineHeight: 1.5,
      },
      subtitle2: {
        fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
        fontWeight: 700,
        lineHeight: 1.4,
      },
      body1: {
        fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
        fontWeight: 500,
        lineHeight: 1.65,
        fontSize: '1rem',
      },
      body2: {
        fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
        fontWeight: 500,
        lineHeight: 1.6,
        fontSize: '0.925rem',
      },
      caption: {
        fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
        fontWeight: 600,
        fontSize: '0.825rem',
        letterSpacing: '0.01em',
      },
      button: {
        fontFamily: ['var(--font-heading)', 'Space Grotesk', 'sans-serif'].join(','),
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
    shape: {
      borderRadius: 0,
    },
    components: {
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 0,
            border: '4px solid #121212',
            boxShadow: '6px 6px 0px #121212',
            marginTop: '8px',
            maxHeight: '280px',
          },
        },
        defaultProps: {
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'left',
          },
          transformOrigin: {
            vertical: 'top',
            horizontal: 'left',
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
            fontWeight: 600,
            fontSize: '0.9rem',
            padding: '10px 16px',
            color: '#121212',
            '&.Mui-selected': {
              backgroundColor: '#F0C020',
              color: '#121212',
              fontWeight: 800,
              '&:hover': {
                backgroundColor: '#e6b81c',
              },
            },
            '&:hover': {
              backgroundColor: '#F0F0F0',
              color: '#121212',
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '4px solid #121212',
            padding: '12px 28px',
            fontSize: '0.95rem',
            boxShadow: '4px 4px 0px #121212',
            transition: 'all 0.15s ease',
            fontFamily: ['Space Grotesk', 'sans-serif'].join(','),
            fontWeight: 700,
            '&:hover': {
              transform: 'translate(-2px, -2px)',
              boxShadow: '6px 6px 0px #121212',
            },
            '&:active': {
              transform: 'translate(2px, 2px)',
              boxShadow: '2px 2px 0px #121212',
            },
          },
          contained: {
            backgroundColor: '#D02020',
            color: '#ffffff',
            '&:hover': {
              backgroundColor: '#b51919',
            },
          },
          outlined: {
            backgroundColor: 'transparent',
            color: 'inherit',
            borderColor: 'currentColor',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.04)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '4px solid #121212',
            backgroundColor: '#ffffff',
            boxShadow: '6px 6px 0px #121212',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            '&:hover': {
              transform: 'translate(-2px, -2px)',
              boxShadow: '8px 8px 0px #121212',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '4px solid #121212',
            boxShadow: '4px 4px 0px #121212',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: '#ffffff',
            borderBottom: '4px solid #121212',
            boxShadow: 'none',
            color: '#121212',
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '4px solid #121212',
            boxShadow: '4px 4px 0px #121212',
            marginBottom: '16px',
            '&:before': {
              display: 'none',
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiInputLabel-root': {
              color: '#333333',
              fontWeight: 700,
              '&.Mui-focused': {
                color: '#D02020',
              },
            },
            '& .MuiOutlinedInput-root': {
              borderRadius: 0,
              backgroundColor: '#ffffff',
              color: '#121212',
              fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
              '& .MuiInputBase-input': {
                color: '#121212',
              },
              '& fieldset': {
                borderWidth: '3px',
                borderColor: '#121212',
              },
              '&:hover fieldset': {
                borderColor: '#D02020',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#1040C0',
                borderWidth: '4px',
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            border: '2px solid #121212',
            fontWeight: 700,
            fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
            boxShadow: '2px 2px 0px #121212',
          },
        },
      },
    },
  };

  return responsiveFontSizes(createTheme(themeOptions));
};
