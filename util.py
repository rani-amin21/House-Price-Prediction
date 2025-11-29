import json
import pickle
import numpy as np

__locations = None
__data_columns = None
__model = None

def get_estimated_price(location, sqft, bhk, bath):
    try:
        loc_index = __data_columns.index("loc_" + location.lower())
    except:
        loc_index = -1

    x = np.zeros(len(__data_columns))
    x[0] = sqft
    x[1] = bath
    x[2] = bhk
    if loc_index >= 0:
        x[loc_index] = 1

    return round(__model.predict([x])[0], 2)

def get_location_names():
    return [loc.replace("loc_", "").title() for loc in __data_columns[3:]]

def load_saved_artifacts():
    print("loading saved artifacts...start")
    global __data_columns
    global __locations
    global __model

    with open("./artifacts/columns.json", "r") as f:
        data = json.load(f)
        __data_columns = data['data columns']
        __locations = __data_columns[3:]

    with open("./artifacts/megacity_housing_prices_model.pickle", 'rb') as f:
        __model = pickle.load(f)

    print("loaded saved artifacts...done")

# Optional test
if __name__ == '__main__':
    load_saved_artifacts()
    print("Locations:", get_location_names())
    print(get_estimated_price('Whitefield', 1000, 2, 2))
    print(get_estimated_price('Andheri', 1000, 2, 2))
    print(get_estimated_price('SG Highway', 1000, 2, 2))