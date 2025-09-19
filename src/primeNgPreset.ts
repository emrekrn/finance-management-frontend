import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MyPreset = definePreset(Aura, {
  primitive: {
    /* override primitive shades to use gray / black tones */
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
      400: '#bdbdbd',
      500: '#9e9e9e',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
      950: '#121212',
    },
    // you can keep other primitive palettes or override more if needed

    finTrack: {
      megamenu: {
        borderRadius: '5rem',
        activeBackground: 'rgba(151,151,151,0.25)',
      },
    },
  },
  semantic: {
    primary: {
      /* use dark tones from primitives (e.g. neutral) */
      50: '{neutral.50}',
      100: '{neutral.100}',
      200: '{neutral.200}',
      300: '{neutral.300}',
      400: '{neutral.400}',
      500: '{neutral.500}',
      600: '{neutral.600}',
      700: '{neutral.700}',
      800: '{neutral.800}',
      900: '{neutral.900}',
      950: '{neutral.950}',
    },
  },
  components: {
    megamenu: {
      css: () => `
        p-megamenu-sub {
          width: 100%;

          .p-megamenu-root-list {
            justify-content: space-between;

            & > .p-megamenu-item {
              flex: 1;

              & > .p-megamenu-item-content {
                border-radius: var(--p-fin-track-megamenu-border-radius);
              }
            }
          }
        }
      `,
    },

    table: {
      css: () => `
        p-table {
          .p-datatable-table-container {
            overflow: visible;
          }
        }
      `,
    },

    selectbutton: {
      css: () => `
        p-selectbutton.color-picker {
          p-togglebutton {
            .p-togglebutton-content {
              padding: .25rem .25rem;
            }
          }
        }
      `,
    },
  },
});
