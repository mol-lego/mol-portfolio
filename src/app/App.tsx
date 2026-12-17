import React from 'react';
import { RouterProvider } from 'react-router';

type Router = React.ComponentProps<typeof RouterProvider>['router'];

export default function App({ router }: { router: Router }) {
  return <RouterProvider router={router} />;
}
