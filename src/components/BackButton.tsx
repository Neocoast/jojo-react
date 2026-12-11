import { useCanGoBack, useNavigate, useRouter } from '@tanstack/react-router';
import { ChevronLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';

const BackButton = () => {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();


  const handleBack = () => {
    if (canGoBack) {
      router.history.back();
    } else {
      navigate({ to: '/' });
    }
  };

  return (
    <div>
      <Button variant="ghost" onClick={handleBack}>
        <ChevronLeft />
        Back
      </Button>
    </div>
  );
};

export { BackButton };
