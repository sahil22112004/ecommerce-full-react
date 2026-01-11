import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { SnackbarProvider } from 'notistack';
import { BrowserRouter} from "react-router";


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
        <BrowserRouter>
        <Provider store={store}> 
      <SnackbarProvider
      autoHideDuration={5000}>
    <App />
     </SnackbarProvider>
    </Provider>
    </BrowserRouter>
  </React.StrictMode>
);


reportWebVitals();
