import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCreateTour, useUpdateTour, useTour } from '../hooks/useTours';

function TourForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: existingTour } = useTour(Number(id), { enabled: isEdit });
  const createTourMutation = useCreateTour();
  const updateTourMutation = useUpdateTour();

  const [formData, setFormData] = useState({
    name: '',
    startPlace: '',
    endPlace: '',
    startTime: '',
    price: 0,
  });

  useEffect(() => {
    if (isEdit && existingTour) {
      setFormData(existingTour);
    }
  }, [isEdit, existingTour]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEdit) {
      updateTourMutation.mutate(
        { id: Number(id), tour: formData },
        {
          onSuccess: () => {
            navigate(`/tours/${id}`);
          },
        },
      );
    } else {
      createTourMutation.mutate(formData, {
        onSuccess: () => {
          navigate('/');
        },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <p>Name:</p>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div>
        <p>Start Place:</p>
        <input
          id="startPlace"
          type="text"
          value={formData.startPlace}
          onChange={(e) => setFormData({ ...formData, startPlace: e.target.value })}
        />
      </div>
      <div>
        <p>End Place:</p>
        <input
          id="endPlace"
          type="text"
          value={formData.endPlace}
          onChange={(e) => setFormData({ ...formData, endPlace: e.target.value })}
        />
      </div>
      <div>
        <p>Start Time:</p>
        <input
          id="startTime"
          type="datetime-local"
          value={formData.startTime}
          onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
        />
      </div>
      <div>
        <p>Price:</p>
        <input
          id="price"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
        />
      </div>
      <button type="submit">Create Tour</button>
    </form>
  );
}

export default TourForm;
